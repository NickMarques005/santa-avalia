import { useContext } from "react";
import { LinkFormToEventsContext } from "./LinkFormToEventsContext";

export const useLinkFormToEvents = () => {
  const context = useContext(LinkFormToEventsContext);
  if (!context) {
    throw new Error(
      "useLinkFormToEvents deve ser usado dentro de LinkFormToEventsProvider",
    );
  }
  return context;
};
