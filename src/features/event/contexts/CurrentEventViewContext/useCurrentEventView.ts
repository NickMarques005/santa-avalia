import { useContext } from "react";
import { CurrentEventViewContext } from "./CurrentEventViewContext";

export const useCurrentEventView = () => {
  const ctx = useContext(CurrentEventViewContext);
  if (!ctx) throw new Error("useCurrentEventView deve ser usado dentro de CurrentEventViewProvider");
  return ctx;
};