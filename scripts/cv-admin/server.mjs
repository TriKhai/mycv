import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { isIPv4 } from "node:net";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { build } from "vite";
import { validateContent } from "./schema.mjs";

const { values } = parseArgs({ options: {
  host: { type: "string", default: "127.0.0.1" },
  port: { type: "string", default: "8787" },
} });
const host = values.host;
const port = Number(values.port);
const [, subnet] = host.split(".").map(Number);
const privateHost = host === "127.0.0.1" || host.startsWith("10.") || host.startsWith("192.168.") ||
  (host.startsWith("172.") && subnet >= 16 && subnet <= 31);
if (!isIPv4(host) || !privateHost) throw new Error("Dùng 127.0.0.1 hoặc một địa chỉ IPv4 LAN của máy.");
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Cổng phải từ 1 đến 65535.");

const address = `${host}:${port}`;
const origin = `http://${address}`;
const pagesOrigin = "https://trikhai.github.io";
const password = randomBytes(18).toString("base64url");
const credential = Buffer.from(`Basic ${Buffer.from(`admin:${password}`).toString("base64")}`);

const root = fileURLToPath(new URL("../../", import.meta.url));
const localDir = path.join(root, ".mycv-local");
const publishedFile = path.join(root, "src", "data", "cv-content.json");
const draftFile = path.join(localDir, "draft.json");
const previewContent = path.join(localDir, "preview-content.json");
const previewBase = "/mycv/";
const editorFiles = {
  "/admin": "index.html",
  "/admin/": "index.html",
  "/admin/editor.mjs": "editor.mjs",
  "/admin/editor.css": "editor.css",
  "/admin/schema.mjs": "schema.mjs",
};
const mimeTypes = new Map(Object.entries({
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
}));

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const digest = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));

async function writeJson(file, value) {
  const temporary = `${file}.${randomBytes(8).toString("hex")}.local`;
  try {
    await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, { flag: "wx" });
    await rename(temporary, file);
  } finally {
    await rm(temporary, { force: true });
  }
}

async function readState() {
  const published = await readJson(publishedFile);
  const draft = await readJson(draftFile).catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  const content = draft?.content ?? published;
  const publishedRevision = digest(published);
  const hasDraft = digest(content) !== publishedRevision;
  const baseRevision = hasDraft ? draft.baseRevision : publishedRevision;
  return {
    content,
    hasDraft,
    conflict: baseRevision !== publishedRevision,
    revision: digest([publishedRevision, draft]),
    baseRevision,
  };
}

async function readBody(request) {
  if (request.headers.origin !== origin) throw new RequestError(403, "Trang này chỉ nhận thao tác từ trang quản trị.");
  if (request.headers["content-type"]?.split(";")[0] !== "application/json") {
    throw new RequestError(415, "Yêu cầu cần có dữ liệu JSON.");
  }
  const parts = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > 512 * 1024) throw new RequestError(413, "Nội dung CV vượt quá 512 KB.");
    parts.push(chunk);
  }
  try {
    const value = JSON.parse(Buffer.concat(parts).toString("utf8"));
    if (!value || typeof value.revision !== "string") throw new Error();
    return value;
  } catch {
    throw new RequestError(400, "Dữ liệu gửi lên không hợp lệ.");
  }
}

function sendJson(response, status, data) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

async function serveFile(request, response, file) {
  const mime = mimeTypes.get(path.extname(file));
  if (!mime) throw new RequestError(404, "Không tìm thấy trang.");
  const info = await stat(file).catch((error) => {
    if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
    return null;
  });
  if (!info?.isFile()) throw new RequestError(404, "Không tìm thấy trang.");
  response.writeHead(200, { "Content-Type": mime, "Content-Length": info.size });
  if (request.method === "HEAD") return response.end();
  await pipeline(createReadStream(file), response);
}

let busy = false;
let previewDir;
let previewSlot = 0;

async function update(request, action) {
  const input = await readBody(request);
  if (busy) throw new RequestError(409, "Máy chủ đang xử lý một thao tác khác.");
  busy = true;
  try {
    const state = await readState();
    if (input.revision !== state.revision) {
      throw new RequestError(409, "Dữ liệu đã thay đổi. Tải lại trang trước khi tiếp tục.");
    }
    if (action === "discard") await rm(draftFile, { force: true });
    if (action === "draft") {
      try {
        validateContent(input.content);
      } catch (error) {
        throw new RequestError(422, error.message);
      }
      await writeJson(draftFile, { content: input.content, baseRevision: state.baseRevision });
    }
    if (action === "stage") {
      if (state.conflict) throw new RequestError(409, "Bản phát hành đã thay đổi từ khi tạo bản nháp.");
      if (state.hasDraft) {
        validateContent(state.content);
        await writeJson(publishedFile, state.content);
      }
      await rm(draftFile, { force: true });
    }
    if (action === "preview") {
      const nextSlot = 1 - previewSlot;
      const nextDir = path.join(localDir, `preview-${nextSlot}`);
      validateContent(state.content);
      await writeJson(previewContent, state.content);
      await build({
        root,
        base: previewBase,
        mode: "cv-draft",
        resolve: { alias: [{ find: "./cv-content.json", replacement: previewContent }] },
        build: { outDir: nextDir, emptyOutDir: true },
      });
      previewDir = nextDir;
      previewSlot = nextSlot;
      return { ...state, preview: previewBase };
    }
    return await readState();
  } finally {
    busy = false;
  }
}

const actions = new Map([
  ["/admin/api/draft", "draft"],
  ["/admin/api/discard", "discard"],
  ["/admin/api/stage", "stage"],
  ["/admin/api/preview", "preview"],
]);

async function handle(request, response) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("X-Frame-Options", "DENY");
  if (request.headers.host !== address) throw new RequestError(400, "Địa chỉ máy chủ không hợp lệ.");

  const url = new URL(request.url, origin);
  if (request.method === "GET" && url.pathname === "/admin/status") {
    if (request.headers.origin === pagesOrigin) response.setHeader("Access-Control-Allow-Origin", pagesOrigin);
    response.setHeader("Vary", "Origin");
    return sendJson(response, 200, { service: "mycv-admin" });
  }

  const given = Buffer.from(request.headers.authorization ?? "");
  if (given.length !== credential.length || !timingSafeEqual(given, credential)) {
    response.setHeader("WWW-Authenticate", 'Basic realm="MyCV Admin"');
    throw new RequestError(401, "Đăng nhập bằng tài khoản và mã hiện trong terminal.");
  }

  if (request.method === "GET" && url.pathname === "/admin/api/draft") {
    return sendJson(response, 200, await readState());
  }
  if (request.method === "POST" && actions.has(url.pathname)) {
    return sendJson(response, 200, await update(request, actions.get(url.pathname)));
  }
  if (!["GET", "HEAD"].includes(request.method)) throw new RequestError(405, "Thao tác không được hỗ trợ.");
  if (url.pathname === "/") return response.writeHead(302, { Location: "/admin" }).end();

  if (Object.hasOwn(editorFiles, url.pathname)) {
    response.setHeader("Content-Security-Policy", "default-src 'self'; base-uri 'none'; form-action 'none'");
    return serveFile(request, response, fileURLToPath(new URL(editorFiles[url.pathname], import.meta.url)));
  }

  if (previewDir && url.pathname.startsWith(previewBase)) {
    const name = decodeURIComponent(url.pathname.slice(previewBase.length)) || "index.html";
    const pieces = name.split("/");
    if (pieces.every((piece) => /^[\p{L}\p{N}_.-]+$/u.test(piece) && !piece.startsWith("."))) {
      return serveFile(request, response, path.join(previewDir, ...pieces));
    }
  }
  throw new RequestError(404, "Không tìm thấy trang.");
}

await mkdir(localDir, { recursive: true });
createServer({ requestTimeout: 15000, headersTimeout: 10000 }, (request, response) => {
  handle(request, response).catch((error) => {
    if (response.headersSent || response.destroyed) return;
    if (error instanceof RequestError) return sendJson(response, error.status, { error: error.message });
    console.error(error);
    sendJson(response, 500, { error: "Không thể hoàn tất thao tác. Xem chi tiết trong terminal." });
  });
}).listen(port, host, () => {
  console.log(`MyCV Admin: ${origin}/admin`);
  console.log("Tài khoản: admin");
  console.log(`Mã đăng nhập: ${password}`);
});
