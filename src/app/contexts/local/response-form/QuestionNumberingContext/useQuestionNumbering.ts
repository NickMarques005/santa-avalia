import { useContext } from "react";
import { QuestionNumberingContext } from "./QuestionNumberingContext";

export const useQuestionNumbering = () => {
  const context = useContext(QuestionNumberingContext);

  if (!context) {
    throw new Error(
      "useQuestionNumbering deve ser usado dentro de QuestionNumberingProvider"
    );
  }

  return context;
};