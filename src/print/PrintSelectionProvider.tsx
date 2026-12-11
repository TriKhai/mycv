import { useMemo, useState, type ReactNode } from "react";
import {
  PrintSelectionContext,
  allIds,
  defaultIds,
  initialIds,
  normalize,
  persist,
  sameIds,
  type PrintSelectionValue,
} from "./printSelection";

export function PrintSelectionProvider({ fixed = false, children }: { fixed?: boolean; children: ReactNode }) {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => initialIds(fixed));

  const value = useMemo<PrintSelectionValue>(() => {
    const update = (next: string[]) => {
      const ids = normalize(next);
      if (!fixed) persist(ids);
      setSelectedIds(ids);
    };
    const selected = new Set(selectedIds);
    return {
      selectedIds,
      isSelected: (id) => selected.has(id),
      toggle: (id) => update(selected.has(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]),
      selectAll: () => update(allIds),
      reset: () => update(defaultIds),
      isDefault: sameIds(selectedIds, defaultIds),
    };
  }, [selectedIds, fixed]);

  return <PrintSelectionContext.Provider value={value}>{children}</PrintSelectionContext.Provider>;
}

