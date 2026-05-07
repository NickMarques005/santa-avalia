import { useContext } from "react";
import { BuilderItemDisplacementContext } from "./BuilderItemDisplacementContext";

export const useBuilderItemDisplacement = () => {
  const context = useContext(BuilderItemDisplacementContext);

  if (!context) {
    throw new Error(
      "useBuilderItemDisplacement deve ser usado dentro de BuilderItemDisplacementProvider"
    );
  }

  return context;
};