import { useContext } from "react";
import { LinkProjectFormsContext } from "./LinkProjectFormsContext";

export const useLinkProjectForms = () => {
  const context = useContext(LinkProjectFormsContext);
  if (!context) {
    throw new Error("useLinkProjectForms deve ser usado dentro de LinkProjectFormsProvider");
  }
  return context;
};
