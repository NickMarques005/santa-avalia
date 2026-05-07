import { useContext } from "react";
import { FormPopoversContext } from "./FormPopoversContext";

export const useFormPopovers = () => {
  const ctx = useContext(FormPopoversContext);
  if (!ctx) {
    throw new Error("useFormPopovers deve ser usado dentro de FormPopoversProvider");
  }
  return ctx;
};