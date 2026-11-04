import { IconType } from "react-icons";
import { ReactNode } from "react";

export type EventManagementCardVariant = "neutral" | "warning" | "danger" | "action";

export interface EventManagementActionCardProps {
  variant: EventManagementCardVariant;
  icon: IconType;
  title: string;
  // Slot opcional ao lado do título (ex.: HoverManyInfoIconWrap explicando
  // pendências que travam a ação) — permanece interativo mesmo com
  // disabled=true (ver .titleRow no module.scss).
  titleAdornment?: ReactNode;
  description: string;
  // Motivo pelo qual a ação está bloqueada agora (estado do evento) — desabilita o card e explica o porquê.
  lockedReason?: string;
  actionLabel: string;
  onAction: () => void;
  loading?: boolean;
  // desabilita o botão de ação E o próprio card (opacidade reduzida, hover
  // sem o efeito dark mode/glow — ver .cardDisabled no module.scss).
  disabled?: boolean;
  isLoadingCard?: boolean; // skeleton — evento ainda não carregou
}
