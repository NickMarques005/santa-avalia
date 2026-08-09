import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";

export function downloadEvaluationsCSV(
  evaluations: BaseEvaluationItem[],
  filename: string,
) {
  const headers = [
    "ID",
    "Título",
    "Projeto",
    "Evento",
    "Status",
    "Nota final",
    "Atualizado em",
  ];
  const rows = evaluations.map((e) => [
    e.id,
    `"${e.title.replace(/"/g, '""')}"`,
    e.projectName ?? "",
    e.eventName ?? "",
    e.status ?? "",
    e.finalGrade?.toString() ?? "",
    e.updatedAt,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}
