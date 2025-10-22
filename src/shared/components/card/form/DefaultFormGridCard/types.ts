import { Form } from "@/shared/types/features/form/form.types";

export interface DefaultFormGridCardProps {
  form: Form;
  className?: string;
  onToggleMenu?: () => void;
  onClick?: () => void;
  isMenuOpen?: boolean;
}