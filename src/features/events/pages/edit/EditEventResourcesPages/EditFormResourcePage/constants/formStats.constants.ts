import { IconType } from "react-icons";
import { LuFileText, LuCircleCheck, LuClock, LuArchive } from "react-icons/lu";

export type FormStatKey = "total" | "published" | "draft" | "archived";

export interface FormStatConfig {
  key: FormStatKey;
  icon: IconType;
  label: string;
}

export const FORM_STATS_CONFIG: FormStatConfig[] = [
  { key: "total", icon: LuFileText, label: "formulários" },
  { key: "published", icon: LuCircleCheck, label: "publicados" },
  { key: "draft", icon: LuClock, label: "rascunhos" },
  { key: "archived", icon: LuArchive, label: "arquivados" },
];