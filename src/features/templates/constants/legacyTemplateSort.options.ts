import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { LegacyTemplateSortType } from "@/features/templates/types/template-mock-sort.types";

// Opções pro sort mock/client-side de Form/Report templates — não as de
// templateSortDropdown.options.ts, que já é 100% backend-driven pra
// disciplina. Ver plano de templates.
export const legacyTemplateSortOptions: SelectDropdownOption<LegacyTemplateSortType>[] =
  [
    { value: "createdAt", label: "Data de criação" },
    { value: "updatedAt", label: "Última edição" },
    { value: "nameAsc", label: "Nome (A - Z)" },
    { value: "nameDesc", label: "Nome (Z - A)" },
    { value: "mostUsed", label: "Mais usados" },
  ];
