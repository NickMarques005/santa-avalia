import { useContext } from "react";
import { ResponseFormValidationContext } from "./ResponseFormValidationContext";

export const useResponseFormValidation = () => {
  const context = useContext(ResponseFormValidationContext);

  if (!context) {
    throw new Error(
      "useResponseFormValidation deve ser usao dentro de ResponseFormValidationProvider"
    );
  }

  return context;
};