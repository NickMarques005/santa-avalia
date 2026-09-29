import { useContext } from "react";
import { CreateFormPanelContext } from "./CreateFormPanelContext";
import { CreateFormPanelContextValue } from "./types";

export const useCreateFormPanel = (): CreateFormPanelContextValue => {
  const ctx = useContext(CreateFormPanelContext);
  if (!ctx) {
    throw new Error(
      "useCreateFormPanel deve ser dentro de CreateFormPanelProvider",
    );
  }
  return ctx;
};
