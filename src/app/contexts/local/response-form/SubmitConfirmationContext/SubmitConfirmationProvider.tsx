import React, { useState, useCallback } from "react";
import { SubmitConfirmationContext } from "./SubmitConfirmationContext";
import { SubmitConfirmationProviderProps } from "./types";

export const SubmitConfirmationProvider: React.FC<
  SubmitConfirmationProviderProps
> = ({ isEnabled, children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Abre o modal de confirmação
  const openConfirmation = useCallback(() => {
    if (isEnabled) {
      setIsModalOpen(true);
    }
  }, [isEnabled]);

  // Fecha o modal de confirmação
  const closeConfirmation = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  // Confirma a ação e fecha o modal
  const confirm = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const value = {
    isEnabled,
    isModalOpen,
    openConfirmation,
    closeConfirmation,
    confirm,
  };

  return (
    <SubmitConfirmationContext.Provider value={value}>
      {children}
    </SubmitConfirmationContext.Provider>
  );
};

SubmitConfirmationProvider.displayName = "SubmitConfirmationProvider";