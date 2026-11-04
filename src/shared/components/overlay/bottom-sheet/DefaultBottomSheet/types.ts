import { DrawerVariant } from "@/shared/components/overlay/drawer/DefaultDrawer/types";

import type { IconType } from "react-icons";

export interface DefaultBottomSheetProps {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  ariaLabel?: string;
  variant?: DrawerVariant;
  title?: string;
  titleIcon?: IconType;
  /** Conteúdo à direita do título (ex: pill de contexto) */
  headerExtra?: React.ReactNode;
  maxHeightVh?: number;
  roundedSize?: string;
  headerClassName?: string;
  contentClassName?: string;
  /** Rodapé fixo (fora da área rolável) — ex: ações Limpar/Concluir */
  footer?: React.ReactNode;
}
