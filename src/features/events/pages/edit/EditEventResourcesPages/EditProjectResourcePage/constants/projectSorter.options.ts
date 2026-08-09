import { ProjectSortValue } from "../hooks/useEventProjectControls";

export const projectSorterOptions: {
  value: ProjectSortValue;
  label: string;
}[] = [
  { value: "recent", label: "Mais recentes" },
  { value: "name_asc", label: "Nome (A-Z)" },
  { value: "progress", label: "Progresso" },
];
