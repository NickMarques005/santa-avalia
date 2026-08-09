import { Form } from "@/features/form/types/form.types";

export interface DefaultFormGridCardProps {
  form: Form;
  className?: string;
  onToggleMenu?: () => void;
  onClick?: () => void;
  isMenuOpen?: boolean;
}