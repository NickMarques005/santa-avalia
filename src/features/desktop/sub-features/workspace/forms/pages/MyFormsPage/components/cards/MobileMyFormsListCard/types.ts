// src/features/.../components/list/types.card.ts
import { Form } from "@/shared/types/features/form/form.types";

export interface MobileMyFormsListCardProps {
  form: Form;
  onToggleMenu: () => void;
  isMenuOpen?: boolean;
  className?: string;
}