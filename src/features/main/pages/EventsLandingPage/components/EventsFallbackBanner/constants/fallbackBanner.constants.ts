import {
  LuAward,
  LuCalendarDays,
  LuChartColumn,
  LuClipboardList,
  LuSearch,
} from "react-icons/lu";
import type { FallbackIllustrationIcon } from "../types";

/** Quantos itens a coluna lateral busca (rascunhos ou eventos do participante). */
export const FALLBACK_SHORTCUTS_LIMIT = 6;

export const CREATOR_ILLUSTRATION_ICONS: FallbackIllustrationIcon[] = [
  { icon: LuCalendarDays, slot: "left" },
  { icon: LuClipboardList, slot: "top" },
  { icon: LuChartColumn, slot: "right" },
];

export const DISCOVER_ILLUSTRATION_ICONS: FallbackIllustrationIcon[] = [
  { icon: LuSearch, slot: "left" },
  { icon: LuCalendarDays, slot: "top" },
  { icon: LuAward, slot: "right" },
];
