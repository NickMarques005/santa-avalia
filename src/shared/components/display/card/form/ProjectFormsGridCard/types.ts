import { FormattedProjectForm } from "@/shared/types/features/form/form.types";

export interface ProjectFormsGridCardProps {
  form: FormattedProjectForm;
  className?: string;
  onToggleMenu?: () => void;
  isMenuOpen?: boolean;
}