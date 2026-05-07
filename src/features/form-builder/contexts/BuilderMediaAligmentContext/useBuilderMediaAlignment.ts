import { useContext } from "react";
import { BuilderMediaAlignmentContext } from "./BuilderMediaAlignmentContext";

export const useBuilderMediaAlignment = () => {
  const context = useContext(BuilderMediaAlignmentContext);

  if (!context) {
    throw new Error(
      "useBuilderMediaAlignment deve ser usado dentro de BuilderMediaAlignmentProvider"
    );
  }

  return context;
};