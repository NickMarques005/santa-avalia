export type ModalType =
  | "DELETE_ACCOUNT"
  | "EXPIRE_SESSION"
  | "LINK_EMAIL_PASSWORD"
  | "CONFIRM_DIALOG";

export interface ModalInstance {
  id: string;
  type: ModalType;
  props: Record<string, unknown>;
  onClose?: () => void;
  /** Impede fechar ao clicar no overlay. Default: false */
  isBlocking?: boolean;
  /** Sobrescreve a config de overlay definida no ModalMap */
  overlayConfig?: OverlayConfig;
}

export type ModalMapEntry = {
  component: React.ComponentType<any>;
  overlayConfig?: OverlayConfig;
};

export interface OverlayConfig {
  /** Opacidade do fundo escuro. Default: 0.5 */
  opacity?: number;
  /** Aplica backdrop-filter blur no overlay. Default: false */
  blur?: boolean;
  /** Cor de fundo do overlay em formato CSS. Default: rgba(0,0,0,<opacity>) */
  color?: string;
}
