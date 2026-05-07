import { useContext } from "react";
import { BuilderImportQuestionsContext } from "./BuilderImportQuestionsContext";
import { BuilderImportQuestionsContextValue } from "./types";

export const useBuilderImportQuestions = (): BuilderImportQuestionsContextValue => {
  const context = useContext(BuilderImportQuestionsContext);

  if (!context) {
    throw new Error(
      "useBuilderImportQuestions deve ser usado dentro de BuilderImportQuestionsProvider"
    );
  }

  return context;
};