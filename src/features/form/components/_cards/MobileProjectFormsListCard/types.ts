import { FormattedProjectForm } from "@/features/form/types/form.types";

export interface MobileProjectFormsListCardProps {
  form: FormattedProjectForm;
  onToggleMenu: () => void;
  isMenuOpen?: boolean;
  className?: string;
}
