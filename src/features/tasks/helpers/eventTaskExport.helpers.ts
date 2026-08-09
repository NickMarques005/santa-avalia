import type { ManualTask } from "@/features/tasks/types/task.types";

export function downloadEventTasksCSV(tasks: ManualTask[], filename: string) {
  const headers = [
    "ID",
    "Título",
    "Evento",
    "Status",
    "Prioridade",
    "Prazo",
    "Responsáveis",
    "Criado em",
  ];
  const rows = tasks.map((t) => [
    t.id,
    `"${t.title.replace(/"/g, '""')}"`,
    t.event?.label ?? "",
    t.status,
    t.priority ?? "",
    t.dueDate ?? "",
    (t.assignees ?? []).map((a) => a.name).join(" | "),
    t.createdAt,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}
