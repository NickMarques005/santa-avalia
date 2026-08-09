import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormStatus } from "@/features/form/types/form.types";

export const formStatusDropdownOptions: SelectDropdownOption<FormStatus>[] = [
  { value: "published", label: "Publicado" },
  { value: "draft", label: "Rascunho" }
];