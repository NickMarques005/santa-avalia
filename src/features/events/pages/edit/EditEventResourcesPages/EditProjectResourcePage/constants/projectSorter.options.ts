import { ProjectSortValue } from "../hooks/useEventProjectControls";

export const projectSorterOptions: {
  value: ProjectSortValue;
  label: string;
}[] = [
  { value: "recent", label: "Mais recentes" },
  { value: "nameAsc", label: "Nome (A-Z)" },
  { value: "grade", label: "Nota" },
];
