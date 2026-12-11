import { Download, FileText, Printer, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { computedGpa, courses, transcript, transcriptPdf, type Course } from "../data/transcript";
import { useLang } from "../i18n/lang";

type Filter = "all" | "major" | "general";
const isMajor = (c: Course) => c.code.startsWith("CT");
const FILTERS: Record<Filter, (c: Course) => boolean> = {
  all: () => true,
  major: isMajor,
  general: (c) => !isMajor(c),
};
const LETTERS = ["A", "B+", "B", "C+", "C", "D+", "D"] as const;

/** The transcript itself: used in the dialog, for printing, and at ?transcript (PDF export). */
export function TranscriptSheet({ filter = "all", print = false }: { filter?: Filter; print?: boolean }) {
  const { t, tx } = useLang();
  const list = courses.filter(FILTERS[filter]);
  const graded = list.filter((c) => c.score4 !== null && !c.conditional);
  const credits = list.reduce((s, c) => s + c.credits, 0);
  const dist = LETTERS.map((l) => ({
    l,
    cr: graded.filter((c) => c.letter === l).reduce((s, c) => s + c.credits, 0),
  })).filter((d) => d.cr > 0);
  const gradedCredits = dist.reduce((s, d) => s + d.cr, 0);

  return (
    <article className={`transcript ${print ? "transcript-print" : ""}`}>
      <header className="transcript-head">
        <div>
          <p className="transcript-kicker">{t("transcriptKicker")}</p>
          <h2>{tx(transcript.school)}</h2>
          <p>
            {tx(transcript.program)} · {tx(transcript.intake)}
          </p>
          <p className="transcript-muted">{tx(transcript.level)}</p>
        </div>
        {print && (
          <p className="transcript-student">
            <strong>Lý Trí Khải</strong>
            <span>
              {t("transcriptIssued")} {transcript.issued}
            </span>
          </p>
        )}
      </header>

      <dl className="transcript-stats">
        <div>
          <dt>{t("transcriptGpa")}</dt>
          <dd>
            {transcript.gpa4}
            <small>/4</small>
          </dd>
        </div>
        <div>
          <dt>{t("transcriptGpa10")}</dt>
          <dd>
            {transcript.gpa10}
            <small>/10</small>
          </dd>
        </div>
        <div>
          <dt>{t("transcriptCredits")}</dt>
          <dd>{transcript.totalCredits}</dd>
        </div>
        <div className="transcript-rank">
          <dt>{t("transcriptRank")}</dt>
          <dd>{tx(transcript.classification)}</dd>
        </div>
      </dl>

      {filter !== "all" && (
        <p className="transcript-subtotal">
          {t("transcriptShown")}: {list.length} · {credits} {t("transcriptCr")} · {t("transcriptGpaShown")}{" "}
          <strong>{computedGpa(list).toFixed(2)}</strong>
        </p>
      )}

      <div className="transcript-dist" aria-label={t("transcriptDist")}>
        {dist.map((d) => (
          <span
            key={d.l}
            className={`dist-${d.l.replace("+", "p")}`}
            style={{ flexGrow: d.cr }}
            title={`${d.l}: ${d.cr} ${t("transcriptCr")}`}
          >
            {d.l} · {Math.round((d.cr / gradedCredits) * 100)}%
          </span>
        ))}
      </div>

      <div className="transcript-table-wrap">
        <table className="transcript-table">
          <thead>
            <tr>
              <th>#</th>
              <th>{t("transcriptCode")}</th>
              <th>{t("transcriptCourse")}</th>
              <th>{t("transcriptCr")}</th>
              <th>/10</th>
              <th>{t("transcriptLetter")}</th>
              <th>/4</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => {
              const n = courses.indexOf(c) + 1;
              return (
                <tr key={c.code} className={c.code === "CT552" ? "is-thesis" : c.conditional ? "is-cond" : undefined}>
                  <td>{n}</td>
                  <td className="mono">{c.code}</td>
                  <td>
                    {tx(c.name)}
                    {c.conditional && <span className="cond-mark"> (*)</span>}
                    {c.code === "CT552" && <span className="thesis-title">{tx(transcript.thesis)}</span>}
                  </td>
                  <td>{c.credits}</td>
                  <td>{c.score10 === null ? t("transcriptExempt") : c.score10.toFixed(1)}</td>
                  <td>
                    <span className={`grade grade-${c.letter.replace("+", "p")}`}>{c.letter}</span>
                  </td>
                  <td>{c.score4 === null ? "" : c.score4.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <footer className="transcript-notes">
        <p>
          (*) {t("transcriptCondNote")} · M: {t("transcriptExemptNote")} · {t("transcriptConduct")}:{" "}
          {tx(transcript.conduct)}
        </p>
        <p>
          {t("transcriptBands")}: {transcript.bands.map((b) => tx(b)).join(" · ")}
        </p>
        <p className="transcript-source">{t("transcriptSource").replace("{date}", transcript.issued)}</p>
      </footer>
    </article>
  );
}

/** "View transcript" button for the Education section, with a dialog and PDF export. */
export function TranscriptButton() {
  const { lang, t } = useLang();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [printing, setPrinting] = useState(false);

  // Print only the transcript: a print copy is mounted at <body> level and the
  // html.print-transcript class hides the rest of the page from the printer.
  useEffect(() => {
    if (!printing) return;
    const html = document.documentElement;
    const title = document.title;
    html.classList.add("print-transcript");
    document.title = transcriptPdf[lang].replace(/\.pdf$/, "");
    const done = () => {
      html.classList.remove("print-transcript");
      document.title = title;
      setPrinting(false);
    };
    window.addEventListener("afterprint", done, { once: true });
    const id = requestAnimationFrame(() => requestAnimationFrame(() => window.print()));
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("afterprint", done);
    };
  }, [printing, lang]);

  const counts = {
    all: courses.length,
    major: courses.filter(FILTERS.major).length,
    general: courses.filter(FILTERS.general).length,
  };

  return (
    <>
      <button type="button" className="transcript-open" onClick={() => dialogRef.current?.showModal()}>
        <FileText size={16} aria-hidden />
        {t("transcriptOpen")}
      </button>

      <dialog
        ref={dialogRef}
        className="transcript-dialog"
        aria-label={t("transcriptTitle")}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      >
        <div className="transcript-toolbar">
          <div className="transcript-filters" role="group" aria-label={t("transcriptFilter")}>
            {(["all", "major", "general"] as const).map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {t(f === "all" ? "transcriptAll" : f === "major" ? "transcriptMajor" : "transcriptGeneral")}
                <span>{counts[f]}</span>
              </button>
            ))}
          </div>
          <div className="transcript-actions">
            <a
              className="transcript-btn primary"
              href={`${import.meta.env.BASE_URL}${transcriptPdf[lang]}`}
              download={transcriptPdf[lang]}
            >
              <Download size={16} aria-hidden />
              {t("transcriptPdf")}
            </a>
            <button type="button" className="transcript-btn" onClick={() => setPrinting(true)}>
              <Printer size={16} aria-hidden />
              {t("print")}
            </button>
            <button
              type="button"
              className="transcript-close"
              onClick={() => dialogRef.current?.close()}
              aria-label={t("close")}
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <TranscriptSheet filter={filter} />
      </dialog>

      {printing &&
        createPortal(
          <div className="transcript-print-root">
            <TranscriptSheet print />
          </div>,
          document.body,
        )}
    </>
  );
}
