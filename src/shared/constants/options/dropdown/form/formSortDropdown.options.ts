import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export const formSortDropdownOptions: SelectDropdownOption<GlobalSorterValue>[] =
  [
    { value: "created_at", label: "Data de criação" },
    { value: "updated_at", label: "Última edição" },
    { value: "name_asc", label: "Nome (A-Z)" },
    { value: "name_desc", label: "Nome (Z-A)" },
    { value: "most_used", label: "Mais usados" },
  ];
