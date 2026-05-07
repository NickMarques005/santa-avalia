import { useContext } from "react";
import { BuilderClipboardMenuContext } from "./BuilderClipboardMenuContext";

export const useBuilderClipboardMenu = () => {
  const context = useContext(BuilderClipboardMenuContext);

  if (!context) {
    throw new Error(
      "useBuilderClipboardMenu precisa ser dentro de BuilderClipboardMenuProvider"
    );
  }

  return context;
};