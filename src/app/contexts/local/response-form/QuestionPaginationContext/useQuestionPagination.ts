import { useContext } from "react";
import { QuestionPaginationContext } from "./QuestionPaginationContext";

export const useQuestionPagination = () => {
  const context = useContext(QuestionPaginationContext);

  if (!context) {
    throw new Error(
      "useQuestionPagination deve ser usado dentro de QuestionPaginationProvider"
    );
  }

  return context;
};