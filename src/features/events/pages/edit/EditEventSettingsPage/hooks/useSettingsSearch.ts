import { useMemo } from "react";
import { SETTINGS_SEARCH_REGISTRY, SettingSearchEntry } from "../constants/settingsSearchRegistry";
import { SettingsViewType } from "@/features/events/types/edit/settings.view.types";

export interface SettingSearchGroup {
  section: string;
  view: SettingsViewType;
  entries: SettingSearchEntry[];
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export const useSettingsSearch = (query: string): SettingSearchGroup[] => {
  return useMemo(() => {
    const q = normalize(query.trim());

    if (!q) return [];

    const matched = SETTINGS_SEARCH_REGISTRY.filter((entry) => {
      const haystack = [entry.label, entry.section, ...(entry.keywords ?? [])]
        .map(normalize)
        .join(" ");

      return haystack.includes(q);
    });

    // agrupar por seção mantendo ordem de aparição no registry
    const groupMap = new Map<string, SettingSearchGroup>();
    for (const entry of matched) {
      const existing = groupMap.get(entry.section);
      if (existing) {
        existing.entries.push(entry);
      } else {
        groupMap.set(entry.section, {
          section: entry.section,
          view: entry.view,
          entries: [entry],
        });
      }
    }

    return Array.from(groupMap.values());
  }, [query]);
};
