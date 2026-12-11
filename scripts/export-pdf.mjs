// Builds the site, opens the print layouts in headless Chrome and saves the PDFs into public/
// (and dist/ so a deploy picks them up): the CV (?print) and the transcript (?transcript),
// each in English and Vietnamese.
//
//   npm run pdf                  # all four PDFs
//   npm run pdf -- transcript    # transcript only (or: -- cv)
//
// Set CHROME_PATH if Chrome/Chromium is not on PATH.
import { execFileSync, spawn } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = 4179;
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
  `http://localhost:${port}/mycv/?${kind === "cv" ? "print" : "transcript"}&lang=${lang}`;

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
    try {
      execFileSync(c, ["--version"], { stdio: "ignore" });
      return c;
    } catch {
      /* try next */
    }
  }
  throw new Error("Chrome/Chromium not found. Set CHROME_PATH to its executable.");
}

async function waitFor(target, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      if ((await fetch(target)).ok) return;
    } catch {
      /* server not up yet */
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Preview server did not start at ${target}`);
}

const chrome = findChrome();
console.log("Building site...");
execFileSync("npm", ["run", "build"], { cwd: root, stdio: "inherit" });

const preview = spawn("npx", ["vite", "preview", "--port", String(port), "--strictPort"], {
  cwd: root,
  stdio: "ignore",
});

try {
  await waitFor(pageUrl("en"));
  console.log("Printing PDFs with", chrome);
  for (const { kind, lang, fileName } of outputs) {
    const out = path.join(root, "public", fileName);
    mkdirSync(path.dirname(out), { recursive: true });
    execFileSync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--virtual-time-budget=10000",
        `--print-to-pdf=${out}`,
        pageUrl(lang, kind),
      ],
      { stdio: "ignore" },
    );
    if (!existsSync(out)) throw new Error(`Chrome did not write ${fileName}.`);
    copyFileSync(out, path.join(root, "dist", fileName));
    console.log(`Saved ${path.relative(root, out)}`);
  }
} finally {
  preview.kill();
}
