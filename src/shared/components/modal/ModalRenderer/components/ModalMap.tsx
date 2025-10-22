import DeleteAccountModal from "@/shared/components/modal/DeleteAccountModal";
import SessionExpiredModal from "@/shared/components/modal/SessionExpiredModal";
import LinkEmailPasswordModal from "../../LinkEmailPasswordModal";
import { ModalType } from "@/shared/types/components/modal.types";
import ConfirmDialogModal from "@/shared/components/modal/ConfirmDialogModal";

export const ModalMap: Record<ModalType, React.ComponentType<any>> = {
  DELETE_ACCOUNT: DeleteAccountModal,
  EXPIRE_SESSION: SessionExpiredModal,
  LINK_EMAIL_PASSWORD: LinkEmailPasswordModal,
  CONFIRM_DIALOG: ConfirmDialogModal,
};