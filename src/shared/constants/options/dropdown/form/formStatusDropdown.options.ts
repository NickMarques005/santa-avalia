import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormStatus } from "@/shared/types/features/form/form.types";

export const formStatusDropdownOptions: SelectDropdownOption<FormStatus>[] = [
  { value: "published", label: "Publicado" },
  { value: "draft", label: "Rascunho" }
];