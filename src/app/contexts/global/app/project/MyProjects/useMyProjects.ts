import { useContext } from "react";
import { MyProjectsContext } from "./MyProjectsContext";

export const useMyProjects = () => {
  const context = useContext(MyProjectsContext);
  if (!context) {
    throw new Error("useMyProjects deve ser usado dentro de MyProjectsProvider");
  }
  return context;
};
