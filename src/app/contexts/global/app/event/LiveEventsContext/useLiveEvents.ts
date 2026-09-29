import { useContext } from "react";
import { LiveEventsContext } from "./LiveEventsContext";

export const useLiveEvents = () => {
  const context = useContext(LiveEventsContext);
  if (!context) {
    throw new Error("useLiveEvents deve ser usado dentro de LiveEventsProvider");
  }
  return context;
};
