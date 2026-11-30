import { ButtonScheme } from "@/shared/types/components/toggle.types";
import { IconType } from "react-icons";

export interface ConfirmationFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  // Botão de cancelar com ação própria (ex.: "Manter aberto" segue a navegação); X/Esc/fundo continuam em onClose.
  onCancel?: () => void;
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
  // Alternativa mais leve ao campo digitado: um checkbox com este texto ("Entendo que…") precisa
  // estar marcado para habilitar o confirmar. Para ações em massa com efeito em cascata.
  acknowledgementLabel?: string;
  // Conteúdo extra renderizado acima dos botões (depois da descrição e do
  // campo de validação) — ex: um checkbox de opção da ação. Se tiver estado,
  // o filho deve ser um componente com estado próprio: passar um ReactNode
  // via useConfirmAction captura um snapshot que não re-renderiza com o
  // estado novo (por isso useConfirmAction não expõe este campo).
  children?: React.ReactNode;
}
