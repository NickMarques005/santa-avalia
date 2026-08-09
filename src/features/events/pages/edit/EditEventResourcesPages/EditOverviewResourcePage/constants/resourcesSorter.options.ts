import { ResourcesTableSortValue } from "../hooks/useEventResourcesControls";

export const resourcesSorterOptions: {
  value: ResourcesTableSortValue;
  label: string;
}[] = [
  { value: "recent", label: "Mais recentes" },
  { value: "name_asc", label: "Nome (A-Z)" },
  { value: "type", label: "Tipo" },
];
