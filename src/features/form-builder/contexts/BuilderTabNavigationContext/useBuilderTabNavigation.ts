import { useContext } from "react";
import { BuilderTabNavigationContext } from "./BuilderTabNavigationContext";

export const useBuilderTabNavigation = () => {
  const context = useContext(BuilderTabNavigationContext);

  if (!context) {
    throw new Error(
      "useBuilderTabNavigation deve ser usado dentro de BuilderTabNavigationProvider"
    );
  }

  return context;
};