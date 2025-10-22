import { Form, FormType } from "@/shared/types/features/form/form.types";

export interface LatestFormGridProps {
  forms: Form[];
  isLoading?: boolean;
  onSelectForm?: (form: Form) => void;
  filterType: FormType | "all";
}