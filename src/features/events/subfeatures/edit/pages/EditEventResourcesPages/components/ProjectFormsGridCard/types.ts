import { CardActionItem } from "@/features/form/components/_cards/FormOverviewGridCard/types";
import type { FormPresenceActor } from "@/features/form-builder/types/form-presence.types";
import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export interface ProjectFormsGridCardProps {
  form: EditFormItem;
  className?: string;
  onOpen?: (form: EditFormItem) => void;
  actions?: CardActionItem[];
  onSelectAction?: (value: string) => void;
  /** Quem está editando o form agora (avatares no canto inferior esquerdo do cover). */
  presence?: FormPresenceActor[];
}