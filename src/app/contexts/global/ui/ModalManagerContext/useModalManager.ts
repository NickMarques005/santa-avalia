import { useContext } from "react";
import { ModalManagerContext } from "./ModalManagerContext";

export const useModalManager = () => {
  const context = useContext(ModalManagerContext);
  if (!context) {
    throw new Error("useModalManager precisa estar dentro de ModalProvider");
  }
  return context;
};