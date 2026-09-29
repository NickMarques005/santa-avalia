import { ButtonScheme } from "@/shared/types/components/toggle.types";
import { IconType } from "react-icons";

export interface ConfirmationFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  isLoading?: boolean;
  title?: string;
  description?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
  // Texto exibido no botão de confirmar durante o loading — só aparece
  // quando `showLoadingText` é true. Default: spinner (BaseLoader).
  loadingText?: string;
  showLoadingText?: boolean;
  icon?: IconType;
  iconSize?: number;
  // Substitui o círculo de ícone padrão por um conteúdo customizado (ex:
  // EventConfirmationVisual, com a imagem do evento). Quando presente,
  // `icon`/`iconSize`/`danger` deixam de influenciar essa área — quem
  // renderiza `visual` controla a aparência inteira dela.
  visual?: React.ReactNode;
  className?: string;
  scheme?: ButtonScheme;
  // Exige digitar `validationValue` (ex: nome do evento) para habilitar o
  // botão de confirmar — mesmo padrão do GitHub ao excluir um repositório.
  requireValidation?: boolean;
  validationValue?: string;
  validationInputTitle?: string;
  validationInputPlaceholder?: string;
  validationErrorMessage?: string;
}
