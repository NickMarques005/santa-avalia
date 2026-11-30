import { IconType } from "react-icons";
import { LuCircleCheck, LuClipboardCheck, LuClockAlert, LuPencilLine, LuX } from "react-icons/lu";

export type EvaluationStatKey = "total" | "completed" | "inProgress" | "overdue" | "discarded";

export interface EvaluationStatConfig {
  key: EvaluationStatKey;
  icon: IconType;
  label: string;
}

export const EVALUATION_STATS_CONFIG: EvaluationStatConfig[] = [
  { key: "total", icon: LuClipboardCheck, label: "avaliações" },
  { key: "completed", icon: LuCircleCheck, label: "concluídas" },
  { key: "inProgress", icon: LuPencilLine, label: "em andamento" },
  { key: "overdue", icon: LuClockAlert, label: "atrasadas" },
  { key: "discarded", icon: LuX, label: "descartadas" },
];
