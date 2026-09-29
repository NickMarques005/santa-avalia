import { useContext } from "react";
import { SessionsEditingPresenceContext } from "./SessionsEditingPresenceContext";

export const useSessionsEditingPresence = () => {
  const context = useContext(SessionsEditingPresenceContext);
  if (!context) {
    throw new Error(
      "useSessionsEditingPresence deve ser usado dentro de SessionsEditingPresenceProvider",
    );
  }
  return context;
};
