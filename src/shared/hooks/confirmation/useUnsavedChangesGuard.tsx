import { useCallback, useEffect, useRef } from "react";
import { FiAlertTriangle } from "react-icons/fi";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";

export interface UnsavedChangesGuardOptions {
  // se true, requestClose abre o modal de confirmação em vez de fechar direto
  hasUnsavedChanges: boolean;
  // chamado quando o usuário confirma que quer descartar as alterações
  onConfirmDiscard: () => void;
  // chamado quando requestClose é invocado sem alterações pendentes
  onCloseFallback?: () => void;
  titleMessage?: string;
  description?: string;
  cancelText?: string;
  confirmText?: string;
}

// Hook genérico de "guarda" para fechamento de painéis/modais com formulário:
// intercepta o pedido de fechar e, se houver alterações não salvas, exibe um
// CONFIRM_DIALOG antes de efetivamente descartar. Desacoplado de
// react-hook-form — quem chama decide como calcular hasUnsavedChanges (ver
// useFormUnsavedChangesGuard para o caso comum de formulários RHF).
export function useUnsavedChangesGuard({
  hasUnsavedChanges,
  onConfirmDiscard,
  onCloseFallback,
  titleMessage = "Tem certeza que deseja sair?",
  description = "Você tem alterações não salvas. Se fechar agora, tudo será descartado.",
  cancelText = "Continuar editando",
  confirmText = "Sim, descartar",
}: UnsavedChangesGuardOptions) {
  const { openModal, closeModal, updateModal } = useModalManager();
  const modalIdRef = useRef<string | null>(null);

  const closeConfirmModal = useCallback(() => {
    if (modalIdRef.current) {
      closeModal(modalIdRef.current);
      modalIdRef.current = null;
    }
  }, [closeModal]);

  const openConfirmModal = useCallback(() => {
    // se já existe modal aberto, apenas traz para foco
    if (modalIdRef.current) {
      updateModal(modalIdRef.current, {});
      return;
    }

    const id = openModal({
      type: "CONFIRM_DIALOG",
      props: {
        titleMessage,
        description,
        cancelText,
        confirmText,
        icon: <FiAlertTriangle />,
        iconColor: "#666",
        onCancel: closeConfirmModal,
        onConfirm: () => {
          closeConfirmModal();
          onConfirmDiscard();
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
  }, [
    openModal,
    closeConfirmModal,
    updateModal,
    onConfirmDiscard,
    titleMessage,
    description,
    cancelText,
    confirmText,
  ]);

  const requestClose = useCallback(() => {
    if (hasUnsavedChanges) {
      openConfirmModal();
    } else {
      onCloseFallback?.();
    }
  }, [hasUnsavedChanges, openConfirmModal, onCloseFallback]);

  // garante que o modal de confirmação fecha se o hook for desmontado
  useEffect(() => {
    return () => {
      if (modalIdRef.current) {
        try {
          closeModal(modalIdRef.current);
        } catch (e) {
          console.warn("[useUnsavedChangesGuard] cleanup closeModal falhou:", e);
        }
        modalIdRef.current = null;
      }
    };
  }, [closeModal]);

  return { requestClose, openConfirmModal, closeConfirmModal };
}
