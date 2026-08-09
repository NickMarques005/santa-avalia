import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { EvaluationDueInfo } from "../types/evaluation.due-tone.types";

export function getEvaluationDueInfo(
  evaluation: BaseEvaluationItem,
): EvaluationDueInfo {
  if (!evaluation.eventEndDate) return { text: "Sem prazo", tone: "none" };

  const due = new Date(evaluation.eventEndDate);
  const dueStart = new Date(due).setHours(0, 0, 0, 0);
  const todayStart = new Date().setHours(0, 0, 0, 0);
  const diffDays = Math.round((dueStart - todayStart) / 86_400_000);

  if (evaluation.status === "completed" && diffDays < 0) {
    return { text: "Sem prazo", tone: "none" };
  }
  if (diffDays < 0) {
    const days = Math.abs(diffDays);
    return {
      text: `Atrasada há ${days} dia${days !== 1 ? "s" : ""}`,
      tone: "overdue",
    };
  }
  if (diffDays === 0) return { text: "Vence hoje", tone: "today" };
  if (diffDays <= 3)
    return {
      text: `Vence em ${diffDays} dia${diffDays !== 1 ? "s" : ""}`,
      tone: "soon",
    };
  return { text: `Vence em ${diffDays} dias`, tone: "normal" };
}
