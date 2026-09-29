import { useCallback, useEffect, useRef } from "react";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import { LuArchive } from "react-icons/lu";

type UseFormArchiveModalBehaviorArgs = {
  formId?: string;
  formTitle?: string;
  onConfirmArchival: (formId: string) => void | Promise<void>;
  onCancelArchival?: () => void;
};

export const useFormArchiveModalBehavior = ({
  formId,
  formTitle,
  onConfirmArchival,
  onCancelArchival,
}: UseFormArchiveModalBehaviorArgs) => {
  const { openModal, closeModal, updateModal } = useModalManager();
  const modalIdRef = useRef<string | null>(null);

  const openConfirmArchivalModal = useCallback(() => {
    if (!formId) {
      console.warn("⚠️ Tentativa de arquivamento sem formId definido");
      return;
    }

    if (modalIdRef.current) {
      updateModal(modalIdRef.current, {});
      return;
    }

    const displayTitle = formTitle || "este formulário";

    const id = openModal({
      type: "CONFIRM_DIALOG",
      props: {
        titleMessage: "Arquivar formulário?",
        description: `Tem certeza que deseja arquivar "${displayTitle}"? Ele deixará de aparecer nas listagens ativas, mas pode ser restaurado depois.`,
        cancelText: "Cancelar",
        confirmText: "Arquivar",
        icon: <LuArchive />,
        iconColor: "#666",
        onCancel: () => {
          if (modalIdRef.current) {
            closeModal(modalIdRef.current);
            modalIdRef.current = null;
          }
          if (typeof onCancelArchival === "function") {
            onCancelArchival();
          }
        },
        onConfirm: async () => {
          if (modalIdRef.current) {
            closeModal(modalIdRef.current);
            modalIdRef.current = null;
          }

          try {
            await onConfirmArchival(formId);
          } catch (error) {
            console.error("❌ Erro ao arquivar formulário:", error);
          }
        },
      },
      options: {
        isBlocking: true,
        onClose: () => {
          modalIdRef.current = null;
        },
      },
    });

    modalIdRef.current = id;
  }, [formId, formTitle, openModal, closeModal, updateModal, onConfirmArchival, onCancelArchival]);

  useEffect(() => {
    return () => {
      if (modalIdRef.current) {
        try {
          closeModal(modalIdRef.current);
        } catch (e) {
          console.warn("⚠️ Cleanup closeModal falhou:", e);
        }
        modalIdRef.current = null;
      }
    };
  }, [closeModal]);

  return {
    openConfirmArchivalModal,
    isModalOpen: modalIdRef.current !== null,
  };
};
