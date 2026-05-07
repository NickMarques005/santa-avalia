import { useContext } from "react";
import { FormQuestionEditorContext } from "./FormQuestionEditorContext";

export const useFormQuestionEditorActions = () => {
  const context = useContext(FormQuestionEditorContext);
  if (!context) {
    throw new Error(
      "useFormQuestionEditorActions deve ser usado dentro de FormQuestionEditorProvider"
    );
  }
  return context;
};