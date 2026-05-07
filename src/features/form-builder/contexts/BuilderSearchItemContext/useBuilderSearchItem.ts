import { useContext } from "react";
import { BuilderSearchItemContext } from "./BuilderSearchItemContext";

export const useBuilderSearchItem = () => {
  const context = useContext(BuilderSearchItemContext);

  if (!context) {
    throw new Error("useBuilderSearchItem must be used within BuilderSearchItemProvider");
  }

  return context;
};