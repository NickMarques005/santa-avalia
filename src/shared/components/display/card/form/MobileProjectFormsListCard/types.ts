import { FormattedProjectForm } from "@/shared/types/features/form/form.types";

export interface MobileProjectFormsListCardProps {
  form: FormattedProjectForm;
  onToggleMenu: () => void;
  isMenuOpen?: boolean;
  className?: string;
}
