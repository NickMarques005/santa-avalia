import { IconType } from "react-icons";
import { LuLayers, LuLink, LuFileStack, LuUnlink } from "react-icons/lu";

export type DisciplineStatKey = "total" | "linked" | "templates" | "unlinked";

export interface DisciplineStatConfig {
  key: DisciplineStatKey;
  icon: IconType;
  label: string;
}

// Ordem de exibição na ResourceStatsBar
export const DISCIPLINE_STATS_CONFIG: DisciplineStatConfig[] = [
  { key: "total", icon: LuLayers, label: "disciplinas" },
  { key: "linked", icon: LuLink, label: "com projetos" },
  { key: "templates", icon: LuFileStack, label: "templates" },
  { key: "unlinked", icon: LuUnlink, label: "sem vínculo" },
];
