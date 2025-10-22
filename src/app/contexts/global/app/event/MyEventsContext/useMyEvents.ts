import { useContext } from "react";
import { MyEventsContext } from "./MyEventsContext";

export const useMyEvents = () => {
  const context = useContext(MyEventsContext);

  if (!context) {
    throw new Error("useMyEvents deve ser dentro de MyEventsProvider");
  }

  return context;
};