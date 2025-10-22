import { useContext } from "react";
import { MyFormsContext } from "./MyFormsContext";

export const useMyForms = () => {
  const context = useContext(MyFormsContext);
  if (!context) {
    throw new Error("useMyForms deve ser usado dentro de MyFormsProvider");
  }
  return context;
};
