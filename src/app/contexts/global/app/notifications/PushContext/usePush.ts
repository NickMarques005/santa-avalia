import { useContext } from "react";
import { PushContext } from "./PushContext";

export const usePush = () => {
  const context = useContext(PushContext);
  if (!context) throw new Error("usePush deve ser usado dentro de PushProvider");
  return context;
};
