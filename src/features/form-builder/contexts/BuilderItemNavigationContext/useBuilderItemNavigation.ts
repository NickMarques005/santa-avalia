import { useContext } from "react";
import { BuilderItemNavigationContext } from "./BuilderItemNavigationContext";

export const useBuilderItemNavigation = () => {
  const context = useContext(BuilderItemNavigationContext);

  if (!context) {
    throw new Error(
      "useBuilderItemNavigation deve ser usado dentro de BuilderItemNavigationProvider"
    );
  }

  return context;
};