import DeleteAccountModal from "@/shared/components/overlay/modal/DeleteAccountModal";
import SessionExpiredModal from "@/shared/components/overlay/modal/SessionExpiredModal";
import LinkEmailPasswordModal from "../../LinkEmailPasswordModal";
import ConfirmDialogModal from "@/shared/components/overlay/modal/ConfirmDialogModal";
import { ModalType, ModalMapEntry } from "@/shared/types/components/modal.types";

export const ModalMap: Record<ModalType, ModalMapEntry> = {
  DELETE_ACCOUNT: {
    component: DeleteAccountModal,
    overlayConfig: { opacity: 0.5, blur: true },
  },
  EXPIRE_SESSION: {
    component: SessionExpiredModal,
    overlayConfig: { opacity: 0.6, blur: false },
  },
  LINK_EMAIL_PASSWORD: {
    component: LinkEmailPasswordModal,
    overlayConfig: { opacity: 0.5, blur: true },
  },
  CONFIRM_DIALOG: {
    component: ConfirmDialogModal,
    overlayConfig: { opacity: 0.4, blur: false },
  },
};