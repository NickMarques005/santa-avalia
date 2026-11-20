import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { FormPresenceActor } from "@/features/form-builder/types/form-presence.types";
import { FormOverviewItem } from "@/features/form/types/form.item.types";

// Alias reaproveitado pelos demais cards de formulário (ProjectFormsGridCard,
// formItem.actions) — mesmo shape de ActionDropdownOption.
export type CardActionItem = ActionDropdownOption;

export interface FormOverviewGridCardProps {
  item: FormOverviewItem;
  className?: string;
  onOpen?: (item: FormOverviewItem) => void;
  actions?: ActionDropdownOption[];
  onSelectAction?: (value: string) => void;
  /** Quem está editando o form agora (avatares no canto inferior esquerdo do cover). */
  presence?: FormPresenceActor[];
}