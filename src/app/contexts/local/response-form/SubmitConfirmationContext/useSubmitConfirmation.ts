import { useContext } from "react";
import { SubmitConfirmationContext } from "./SubmitConfirmationContext";

export const useSubmitConfirmation = () => {
  const context = useContext(SubmitConfirmationContext);

  if (!context) {
    throw new Error(
      "useSubmitConfirmation deve ser usado dentro de SubmitConfirmationProvider"
    );
  }

  return context;
};