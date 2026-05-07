import React from "react";
import { PrintableChoiceQuestionProps } from "./types";
import "@/shared/styles/components/print/form-print.scss";

const PrintableChoiceQuestion: React.FC<PrintableChoiceQuestionProps> = ({
  question,
}) => {
  if (!question.options || question.options.length === 0) {
    return (
      <p className="printable-question-no-options">Sem opções definidas</p>
    );
  }

  const isMultipleChoice = question.questionType === "multiple_choice";
  const isDropdown = question.questionType === "dropdown";

  // Dropdown mostra lista numerada
  if (isDropdown) {
    return (
      <div className="printable-options-dropdown">
        <ol className="printable-options-list">
          {question.options.map((option) => (
            <li key={option.id} className="printable-option-item">
              {option.label}
            </li>
          ))}
        </ol>
      </div>
    );
  }

  // Multiple choice e checkboxes mostram marcadores
  return (
    <div className="printable-options">
      {question.options.map((option) => (
        <div key={option.id} className="printable-option">
          {/* Marcador (círculo para radio, quadrado para checkbox) */}
          <span
            className={`printable-option-marker ${
              isMultipleChoice
                ? "printable-option-marker-radio"
                : "printable-option-marker-checkbox"
            }`}
            aria-label={isMultipleChoice ? "Círculo" : "Quadrado"}
          />

          <span className="printable-option-label">{option.label}</span>

          {/* Imagem da opção (se existir) */}
          {option.imageUrl && (
            <div className="printable-option-image">
              <img
                src={option.imageUrl}
                alt={option.label}
                className="printable-option-image-img"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default PrintableChoiceQuestion;
PrintableChoiceQuestion.displayName = "PrintableChoiceQuestion";
