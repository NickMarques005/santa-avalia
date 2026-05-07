import { useContext } from "react";
import { BuilderShortcutContext } from "./BuilderShortcutContext";

export const useBuilderShortcuts = () => {
  const context = useContext(BuilderShortcutContext);

  if (!context) {
    throw new Error(
      "useBuilderShortcuts deve ser usado dentro de BuilderShortcutProvider"
    );
  }

  return context;
};