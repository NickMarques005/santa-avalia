import { useContext } from "react";
import { AddDisciplineTemplatesContext } from "./AddDisciplineTemplatesContext";

export const useAddDisciplineTemplates = () => {
  const context = useContext(AddDisciplineTemplatesContext);
  if (!context) {
    throw new Error(
      "useAddDisciplineTemplates deve ser usado dentro de AddDisciplineTemplatesProvider",
    );
  }
  return context;
};
