import { useContext } from "react";
import { BuilderMainMenuContext } from "./BuilderMainMenuContext";

export const useBuilderMainMenu = () => {
  const context = useContext(BuilderMainMenuContext);

  if (!context) {
    throw new Error(
      "useBuilderMainMenu deve ser usado dentro de BuilderMainMenuProvider"
    );
  }

  return context;
};