import { useContext } from "react";
import { PendingEventsContext } from "./PendingEventsContext";

export const usePendingEvents = () => {
  const context = useContext(PendingEventsContext);

  if (!context) {
    throw new Error("usePendingEvents deve ser usado dentro de PendingEventsProvider");
  }

  return context;
};