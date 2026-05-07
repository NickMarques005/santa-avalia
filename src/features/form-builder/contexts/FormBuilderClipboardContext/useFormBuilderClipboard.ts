import { useContext } from "react";
import { FormBuilderClipboardContext } from "./FormBuilderClipboardContext";

export const useFormBuilderClipboard = () => {
  const context = useContext(FormBuilderClipboardContext);

  if (!context) {
    throw new Error(
      "useFormBuilderClipboard precisa ser usado dentro de FormBuilderClipboardProvider"
    );
  }

  return context;
};
