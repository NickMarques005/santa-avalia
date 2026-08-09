import { ProjectStatus } from "@/features/projects/types/project.types";

export type ProjectStatusFilterValue = ProjectStatus | "all";

export const projectStatusFilterOptions: {
  value: ProjectStatusFilterValue;
  label: string;
}[] = [
  { value: "all", label: "Todos os status" },
  { value: "scheduled", label: "Agendado" },
  { value: "in_progress", label: "Em andamento" },
  { value: "incomplete", label: "Incompleto" },
  { value: "presented", label: "Apresentado" },
  { value: "not_presented", label: "Não apresentado" },
];
