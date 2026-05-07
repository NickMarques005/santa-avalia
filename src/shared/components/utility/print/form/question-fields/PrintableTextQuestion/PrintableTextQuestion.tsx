import React from "react";
import { PrintableTextQuestionProps } from "./types";
import "@/shared/styles/components/print/form-print.scss";

// Renderiza questões de texto (short_text, long_text, email, number)s
const PrintableTextQuestion: React.FC<PrintableTextQuestionProps> = ({
  question,
  options,
}) => {
  if (!options.includeAnswerSpaces) {
    return null;
  }

  const isLongText = question.questionType === "long_text";
  const heightMap: Record<string, string> = {
    small: "15mm",
    medium: "25mm",
    large: "40mm",
  };

  const height = isLongText
    ? heightMap.large // Sempre grande para long_text
    : heightMap[options.answerSpaceSize];

  return (
    <div className="printable-answer-space-text">
      <div
        className="printable-answer-space"
        style={{ minHeight: height }}
        aria-label="Espaço para resposta"
      />
    </div>
  );
};

export default PrintableTextQuestion;
PrintableTextQuestion.displayName = "PrintableTextQuestion";
