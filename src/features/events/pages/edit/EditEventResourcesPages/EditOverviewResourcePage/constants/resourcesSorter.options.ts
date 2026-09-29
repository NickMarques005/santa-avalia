import { ResourcesTableSortValue } from "../hooks/useEventResourcesControls";

export const resourcesSorterOptions: {
  value: ResourcesTableSortValue;
  label: string;
}[] = [
  { value: "recent", label: "Mais recentes" },
  { value: "nameAsc", label: "Nome (A-Z)" },
  { value: "nameDesc", label: "Nome (Z-A)" },
];
