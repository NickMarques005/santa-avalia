import { Form, FormType } from "@/features/form/types/form.types";

export interface LatestFormGridProps {
  forms: Form[];
  isLoading?: boolean;
  onSelectForm?: (form: Form) => void;
  filterType: FormType | "all";
}