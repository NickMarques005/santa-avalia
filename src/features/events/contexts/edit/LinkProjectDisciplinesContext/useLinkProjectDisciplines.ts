import { useContext } from "react";
import { LinkProjectDisciplinesContext } from "./LinkProjectDisciplinesContext";

export const useLinkProjectDisciplines = () => {
  const context = useContext(LinkProjectDisciplinesContext);
  if (!context) {
    throw new Error(
      "useLinkProjectDisciplines deve ser usado dentro de LinkProjectDisciplinesProvider",
    );
  }
  return context;
};
