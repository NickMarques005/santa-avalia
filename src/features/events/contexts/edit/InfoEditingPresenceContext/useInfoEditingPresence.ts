import { useContext } from "react";
import { InfoEditingPresenceContext } from "./InfoEditingPresenceContext";

export const useInfoEditingPresence = () => {
  const context = useContext(InfoEditingPresenceContext);
  if (!context) {
    throw new Error(
      "useInfoEditingPresence deve ser usado dentro de InfoEditingPresenceProvider",
    );
  }
  return context;
};
