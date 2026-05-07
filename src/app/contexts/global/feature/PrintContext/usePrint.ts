import { useContext } from "react";
import { PrintContextValue } from "./types";
import { PrintContext } from "./PrintContext";

export const usePrint = (): PrintContextValue => {
  const context = useContext(PrintContext);
  if (!context) {
    throw new Error("usePrint precisa ser usado dentro de PrintProvider");
  }
  return context;
};