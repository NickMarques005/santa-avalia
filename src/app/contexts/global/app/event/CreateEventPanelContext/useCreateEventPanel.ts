import { useContext } from "react";
import { CreateEventPanelContext } from "./CreateEventPanelContext";
import { CreateEventPanelContextValue } from "./types";

export const useCreateEventPanel = (): CreateEventPanelContextValue => {
  const ctx = useContext(CreateEventPanelContext);
  if (!ctx) {
    throw new Error(
      "useCreateEventPanel deve ser dentro de CreateEventPanelProvider",
    );
  }
  return ctx;
};
