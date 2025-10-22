import { useEffect, useRef } from "react";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import React from "react";

interface UseDeleteAccountModalHandlerParams {
  handleDeleteAccount: () => Promise<void>;
  deletingAccount: boolean;
  errors: Partial<Record<"usernameOrEmail", string>>;
  values: Record<"usernameOrEmail", string>;
  handleChange: (field: "usernameOrEmail") => (e: React.ChangeEvent<HTMLInputElement>) => void;
  clearValues: () => void;
  validateAll: () => boolean;
}

export const useDeleteAccountModalHandler = ({
  handleDeleteAccount,
  handleChange,
  clearValues,
  deletingAccount,
  errors,
  values,
}: UseDeleteAccountModalHandlerParams) => {
  const { openModal, closeModal, updateModal } = useModalManager();
  const modalIdRef = useRef<string | null>(null);

  const handleDeleteAccountModal = async () => {
    try {
      await handleDeleteAccount();
      if (modalIdRef.current) closeModal(modalIdRef.current);
    } catch (error) {
      console.error("Erro ao deletar conta:", error);
    }
  };

  const handleCancel = () => {
    clearValues();
  }

  const showDeleteAccountModal = () => {
    modalIdRef.current = openModal({
      type: "DELETE_ACCOUNT",
      props: {
        onCancel: () => {
          handleCancel();
          if (modalIdRef.current) closeModal(modalIdRef.current);
        },
        onDelete: handleDeleteAccountModal,
        handleChange,
        values,
        errors,
        isDeleting: deletingAccount,
      },
      options: {
        isBlocking: false, onClose: () => {
          handleCancel();
          if (modalIdRef.current) closeModal(modalIdRef.current);
        },
      }
    });
  };

  // Atualiza as props do modal sempre que elas mudarem
  useEffect(() => {
    if (modalIdRef.current) {
      updateModal(modalIdRef.current, {
        values,
        errors,
        isDeleting: deletingAccount,
        onDelete: handleDeleteAccountModal,
      });
    }
  }, [values, errors, deletingAccount, updateModal]);

  return { showDeleteAccountModal };
};
