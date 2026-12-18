// Builds the site, opens the print layouts in headless Chrome and saves the PDFs into public/
// (and dist/ so a deploy picks them up): the CV (?print) and the transcript (?transcript),
// each in English and Vietnamese.
//
//   npm run pdf                  # all four PDFs
//   npm run pdf -- transcript    # transcript only (or: -- cv)
//
// Set CHROME_PATH if Chrome/Chromium is not on PATH.
import { execFile, execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { promisify } from "node:util";
import { build, preview } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = 4179;
const runChrome = promisify(execFile);
// `npm run pdf` writes the CV and transcript PDFs; `npm run pdf -- transcript` (or `-- cv`)
// writes only one kind.
const only = process.argv[2];
const outputs = [
  { kind: "cv", lang: "en", fileName: "Ly-Tri-Khai-CV.pdf" },
  { kind: "cv", lang: "vi", fileName: "Ly-Tri-Khai-CV-VI.pdf" },
  { kind: "transcript", lang: "en", fileName: "Ly-Tri-Khai-Transcript.pdf" },
  { kind: "transcript", lang: "vi", fileName: "Ly-Tri-Khai-Bang-diem.pdf" },
].filter((o) => !only || o.kind === only);
const pageUrl = (lang, kind = "cv") =>
  `http://127.0.0.1:${port}/mycv/?${kind === "cv" ? "print" : "transcript"}&lang=${lang}`;

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "google-chrome",
    "google-chrome-stable",
    "chromium",
    "chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ].filter(Boolean);
  for (const c of candidates) {
    if (path.isAbsolute(c)) {
      if (existsSync(c)) return c;
      continue;
    }
    try {
      execFileSync(c, ["--version"], { stdio: "ignore" });
      return c;
    } catch {
      /* try next */
    }
  }
  throw new Error("Chrome/Chromium not found. Set CHROME_PATH to its executable.");
}

const chrome = findChrome();
console.log("Building site...");
execFileSync(process.execPath, [path.join(root, "node_modules", "typescript", "bin", "tsc"), "-b"], {
  cwd: root, stdio: "inherit",
});
await build({ root });

const profile = mkdtempSync(path.join(tmpdir(), "mycv-pdf-"));
let server;
try {
  server = await preview({ root, preview: { host: "127.0.0.1", port, strictPort: true } });
  console.log("Printing PDFs with", chrome);
  for (const { kind, lang, fileName } of outputs) {
    const generated = path.join(profile, fileName);
    await runChrome(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--virtual-time-budget=10000",
        `--user-data-dir=${profile}`,
        `--print-to-pdf=${generated}`,
        pageUrl(lang, kind),
      ],
      { timeout: 30000 },
    );
    if (!existsSync(generated)) throw new Error(`Chrome did not write ${fileName}.`);
  }
  for (const { fileName } of outputs) {
    const generated = path.join(profile, fileName);
    const out = path.join(root, "public", fileName);
    mkdirSync(path.dirname(out), { recursive: true });
    copyFileSync(generated, out);
    copyFileSync(generated, path.join(root, "dist", fileName));
    console.log(`Saved ${path.relative(root, out)}`);
  }
} finally {
  if (server) await new Promise((resolve) => server.httpServer.close(resolve));
  rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
}
