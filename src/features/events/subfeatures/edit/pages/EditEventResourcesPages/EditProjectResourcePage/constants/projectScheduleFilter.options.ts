export type ProjectScheduleFilterValue = "all" | "scheduled" | "not_scheduled";

// "Agendado" = publicado + ao menos 1 FormAssignment com sessão designada
// (ver Project.isScheduled). Ver projectStatusBadge.config.ts.
export const projectScheduleFilterOptions: {
  value: ProjectScheduleFilterValue;
  label: string;
}[] = [
  { value: "all", label: "Agendamento: todos" },
  { value: "scheduled", label: "Agendado" },
  { value: "not_scheduled", label: "Não agendado" },
];
