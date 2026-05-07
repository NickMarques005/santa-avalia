import { useContext } from "react";
import { QuestionShuffleContext } from "./QuestionShuffleContext";

export const useQuestionShuffle = () => {
  const context = useContext(QuestionShuffleContext);

  if (!context) {
    throw new Error(
      "useQuestionShuffle deve ser usado dentro de QuestionShuffleProvider"
    );
  }

  return context;
};