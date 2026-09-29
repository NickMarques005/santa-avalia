export type ProjectScheduleFilterValue = "all" | "scheduled" | "not_scheduled";

// "Agendado" = publicado + ao menos 1 FormAssignment com sessão designada
// (ver Project.isScheduled) — substitui o antigo filtro por ProjectStatus
// (scheduled/in_progress/incomplete/presented/not_presented), que filtrava
// por um campo sempre igual a "scheduled" pra todo projeto (stub até a
// Tarefa 4/Evaluations existir de verdade). Ver projectStatusBadge.config.ts.
export const projectScheduleFilterOptions: {
  value: ProjectScheduleFilterValue;
  label: string;
}[] = [
  { value: "all", label: "Agendamento: todos" },
  { value: "scheduled", label: "Agendado" },
  { value: "not_scheduled", label: "Não agendado" },
];
