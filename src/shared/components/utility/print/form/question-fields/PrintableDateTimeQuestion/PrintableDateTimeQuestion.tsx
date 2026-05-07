import React from "react";
import { PrintableDateTimeQuestionProps } from "./types";
import "@/shared/styles/components/print/form-print.scss";

// Renderiza questões de data e hora

export const PrintableDateTimeQuestion: React.FC<
  PrintableDateTimeQuestionProps
> = ({ question, options }) => {
  if (!options.includeAnswerSpaces) {
    return null;
  }

  const isDate = question.questionType === "date";
  const isTime = question.questionType === "time";

  return (
    <div className="printable-datetime">
      {isDate && (
        <div className="printable-datetime-date">
          <div className="printable-datetime-field">
            <label className="printable-datetime-label">Dia:</label>
            <div className="printable-datetime-input" />
          </div>
          <div className="printable-datetime-separator">/</div>
          <div className="printable-datetime-field">
            <label className="printable-datetime-label">Mês:</label>
            <div className="printable-datetime-input" />
          </div>
          <div className="printable-datetime-separator">/</div>
          <div className="printable-datetime-field">
            <label className="printable-datetime-label">Ano:</label>
            <div className="printable-datetime-input printable-datetime-input-year" />
          </div>
        </div>
      )}

      {isTime && (
        <div className="printable-datetime-time">
          <div className="printable-datetime-field">
            <label className="printable-datetime-label">Hora:</label>
            <div className="printable-datetime-input" />
          </div>
          <div className="printable-datetime-separator">:</div>
          <div className="printable-datetime-field">
            <label className="printable-datetime-label">Minutos:</label>
            <div className="printable-datetime-input" />
          </div>
        </div>
      )}
    </div>
  );
};

export default PrintableDateTimeQuestion;
PrintableDateTimeQuestion.displayName = "PrintableDateTimeQuestion";
