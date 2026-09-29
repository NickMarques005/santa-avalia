import { useContext } from "react";
import { SessionsDndContext } from "./SessionsDndContext";

export const useSessionsDnd = () => {
  const context = useContext(SessionsDndContext);
  if (!context) {
    throw new Error("useSessionsDnd deve ser usado dentro de SessionsDndProvider");
  }
  return context;
};
