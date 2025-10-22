export type ModalType =
"DELETE_ACCOUNT" | "EXPIRE_SESSION" | "LINK_EMAIL_PASSWORD" |
"CONFIRM_DIALOG";

export type ModalInstance = ModalBase;

export interface ModalBase {
  id: string;
  type: ModalType;
  props: any;
  isBlocking: boolean;
  onClose?: () => void;
  priority: number;
}