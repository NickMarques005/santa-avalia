import { useContext } from "react";
import { AlterFormLinkedProjectsContext } from "./AlterFormLinkedProjectsContext";

export const useAlterFormLinkedProjects = () => {
  const context = useContext(AlterFormLinkedProjectsContext);
  if (!context) {
    throw new Error(
      "useAlterFormLinkedProjects deve ser usado dentro de AlterFormLinkedProjectsProvider",
    );
  }
  return context;
};
