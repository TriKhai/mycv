import { useEffect, useRef, useState } from "react";
import { Download, Printer, Settings } from "lucide-react";
import { pdfFileNames, projects } from "../data/cv";
import { useLang } from "../i18n/lang";
import { usePrintSelection } from "../print/printSelection";

/** Short label for the checklist: the part before ":" of the title, or the explicit shortTitle. */
function useShortTitle() {
  const { tx } = useLang();
  return (p: (typeof projects)[number]) => tx(p.shortTitle ?? p.title).split(":")[0];
}

/** Checklist of projects to include when printing or downloading the CV. */
export function ProjectPicker() {
  const { t } = useLang();
  const shortTitle = useShortTitle();
  const { isSelected, toggle, selectAll, reset, selectedIds, isDefault } = usePrintSelection();

  return (
    <div className="picker">
      <p className="picker-head">
        {t("pickerTitle")}
        <span className="picker-count">
          {selectedIds.length}/{projects.length}
        </span>
      </p>
      <ul className="picker-list">
        {projects.map((p) => (
          <li key={p.id}>
            <label>
              <input type="checkbox" checked={isSelected(p.id)} onChange={() => toggle(p.id)} />
              <span>{shortTitle(p)}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="picker-actions">
        <button type="button" onClick={selectAll} disabled={selectedIds.length === projects.length}>
          {t("pickerAll")}
        </button>
        <button type="button" onClick={reset} disabled={isDefault}>
          {t("pickerReset")}
        </button>
      </div>
      {!isDefault && <p className="picker-hint">{t("pickerHint")}</p>}
    </div>
  );
}

/** Gear button that opens the CV settings (project checklist) in a popover. */
export function SettingsMenu() {
  const { t } = useLang();
  const { isDefault } = usePrintSelection();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="settings" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="settings-button"
        aria-label={t("settings")}
        title={t("settings")}
        aria-expanded={open}
        aria-controls="cv-settings"
        onClick={() => setOpen((v) => !v)}
      >
        <Settings size={15} aria-hidden />
        {!isDefault && <span className="settings-dot" aria-hidden />}
      </button>
      {open && (
        <div className="settings-popover" id="cv-settings" role="dialog" aria-label={t("settings")}>
          <ProjectPicker />
        </div>
      )}
    </div>
  );
}

/**
 * Download link for the pre-generated PDF when the default projects are selected;
 * otherwise opens the print dialog (Save as PDF) with the visitor's selection.
 */
export function DownloadCv({ className, children }: { className?: string; children?: React.ReactNode }) {
  const { lang, t } = useLang();
  const { isDefault } = usePrintSelection();
  const fileName = pdfFileNames[lang];

  if (isDefault && import.meta.env.MODE !== "cv-draft") {
    return (
      <a className={className} href={`${import.meta.env.BASE_URL}${fileName}`} download={fileName}>
        {children ?? (
          <>
            <Download size={16} aria-hidden />
            {t("download")}
          </>
        )}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={() => window.print()} title={t("pickerHint")}>
      {children ?? (
        <>
          <Printer size={16} aria-hidden />
          {t("downloadSelected")}
        </>
      )}
    </button>
  );
}
