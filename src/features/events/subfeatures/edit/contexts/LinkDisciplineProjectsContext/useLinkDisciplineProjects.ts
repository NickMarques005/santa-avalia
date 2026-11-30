import { useContext } from "react";
import { LinkDisciplineProjectsContext } from "./LinkDisciplineProjectsContext";

export const useLinkDisciplineProjects = () => {
  const context = useContext(LinkDisciplineProjectsContext);
  if (!context) {
    throw new Error(
      "useLinkDisciplineProjects deve ser usado dentro de LinkDisciplineProjectsProvider",
    );
  }
  return context;
};
