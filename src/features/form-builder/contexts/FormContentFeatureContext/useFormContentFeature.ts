import { useContext } from "react";
import { FormContentFeatureContext } from "./FormContentFeatureContext";

export function useFormContentFeature() {
  const context = useContext(FormContentFeatureContext);

  if (!context) {
    throw new Error(
      "useFormQuestionFeature deve ser usado dentro de um FormQuestionFeatureProvider"
    );
  }

  return context;
}
