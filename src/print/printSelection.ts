import { createContext, useContext } from "react";
import { projects } from "../data/cv";

/**
 * Which projects go into the printed / downloaded resume.
 * Defaults to the projects marked `inPdf` in data/cv.ts; the visitor's choice is saved in localStorage.
 * In `?print` mode (used by `npm run pdf`) the saved choice is ignored so the generated PDFs stay
 * deterministic; `?projects=id1,id2` can override it there.
 */

export const STORAGE_KEY = "cv-print-projects";
export const allIds = projects.map((p) => p.id);
export const defaultIds = projects.filter((p) => p.inPdf).map((p) => p.id);

/** Keep known ids only, in the same order as the projects list. */
export const normalize = (ids: Iterable<string>) => {
  const wanted = new Set(ids);
  return allIds.filter((id) => wanted.has(id));
};

export const sameIds = (a: string[], b: string[]) => a.length === b.length && a.every((id, i) => id === b[i]);

export function initialIds(fixed: boolean): string[] {
  const fromUrl = new URLSearchParams(window.location.search).get("projects");
  if (fromUrl !== null) return normalize(fromUrl.split(","));
  if (fixed) return defaultIds;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed: unknown = JSON.parse(saved);
      if (Array.isArray(parsed)) return normalize(parsed.filter((x): x is string => typeof x === "string"));
    }
  } catch {
    // Corrupt value or storage unavailable: fall back to the defaults.
  }
  return defaultIds;
}

export function persist(ids: string[]) {
  try {
    if (sameIds(ids, defaultIds)) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore: the choice just won't survive a reload.
  }
}

export interface PrintSelectionValue {
  selectedIds: string[];
  isSelected: (id: string) => boolean;
  toggle: (id: string) => void;
  selectAll: () => void;
  reset: () => void;
  /** True when the selection matches the pre-generated PDFs, so they can be downloaded as-is. */
  isDefault: boolean;
}

export const PrintSelectionContext = createContext<PrintSelectionValue | null>(null);

export function usePrintSelection() {
  const ctx = useContext(PrintSelectionContext);
  if (!ctx) throw new Error("usePrintSelection must be used inside <PrintSelectionProvider>");
  return ctx;
}
