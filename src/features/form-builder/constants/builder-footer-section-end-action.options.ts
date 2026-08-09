import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { SectionEndAction } from "@/features/form/types/form.types";

export const builderFooterSectionEndActionOptions: SelectDropdownOption<SectionEndAction>[] =
  [
    {
      value: "continue",
      label: "Continuar para a próxima seção",
    },
    {
      value: "submit",
      label: "Enviar formulário",
    },
  ];
