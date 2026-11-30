import { useCallback, useEffect, useRef } from "react";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import { LuTrash2 } from "react-icons/lu";

type UseFormRemovalModalBehaviorArgs = {
  formId?: string;
  formTitle?: string;
  // Form do evento: a confirmação avisa que os vínculos com projetos são desfeitos
  isEventForm?: boolean;
  onConfirmRemoval: (formId: string) => void | Promise<void>;
  onCancelRemoval?: () => void;
};

export const useFormRemovalModalBehavior = ({
  formId,
  formTitle,
  isEventForm = false,
  onConfirmRemoval,
  onCancelRemoval,
}: UseFormRemovalModalBehaviorArgs) => {
  const { openModal, closeModal, updateModal } = useModalManager();
  const modalIdRef = useRef<string | null>(null);

  const openConfirmRemovalModal = useCallback(() => {
    if (!formId) {
      console.warn("⚠️ Tentativa de remoção sem formId definido");
      return;
    }

    // Se modal já está aberto, apenas atualiza
    if (modalIdRef.current) {
      updateModal(modalIdRef.current, {});
      return;
    }

    const displayTitle = formTitle || "este formulário";

    const id = openModal({
      type: "CONFIRM_DIALOG",
      props: {
        titleMessage: "Mover para a lixeira?",
        description: isEventForm
          ? `Tem certeza que deseja mover "${displayTitle}" para a lixeira? Ele sai do evento e os vínculos com projetos são desfeitos; fica 30 dias na lixeira e pode ser restaurado como rascunho. Não é possível se já houver avaliação iniciada ou projeto publicado usando o formulário.`
          : `Tem certeza que deseja mover "${displayTitle}" para a lixeira? Ele fica 30 dias na lixeira e pode ser restaurado como rascunho.`,
        cancelText: "Cancelar",
        confirmText: "Mover para lixeira",
        icon: <LuTrash2 />,
        iconColor: "#666",
        onCancel: () => {
          if (modalIdRef.current) {
            closeModal(modalIdRef.current);
            modalIdRef.current = null;
          }
          if (typeof onCancelRemoval === "function") {
            onCancelRemoval();
          }
        },
        onConfirm: async () => {
          if (modalIdRef.current) {
            closeModal(modalIdRef.current);
            modalIdRef.current = null;
          }

          try {
            await onConfirmRemoval(formId);
          } catch (error) {
            console.error("❌ Erro ao mover formulário para lixeira:", error);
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
  }, [formId, formTitle, isEventForm, openModal, closeModal, updateModal, onConfirmRemoval, onCancelRemoval]);

  // Cleanup: fecha modal se componente desmontar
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
    openConfirmRemovalModal,
    isModalOpen: modalIdRef.current !== null,
  };
};