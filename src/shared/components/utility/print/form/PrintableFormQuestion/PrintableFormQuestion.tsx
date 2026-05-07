import React from "react";
import { PrintableFormQuestionProps } from "./types";
import {
  FormPrintOptions,
  PrintableQuestion,
} from "@/shared/types/features/form/form-print.types";
import PrintableTextQuestion from "../question-fields/PrintableTextQuestion";
import PrintableChoiceQuestion from "../question-fields/PrintableChoiceQuestion";
import PrintableScaleQuestion from "../question-fields/PrintableScaleQuestion";
import PrintableGridQuestion from "../question-fields/PrintableGridQuestion";
import PrintableDateTimeQuestion from "../question-fields/PrintableDateTimeQuestion";
import "@/shared/styles/components/print/form-print.scss";

// Renderiza uma questão com base no seu tipo
export const PrintableFormQuestion: React.FC<PrintableFormQuestionProps> = ({
  question,
  options,
}) => {
  const classes = [
    "printable-question",
    "avoid-break",
    question.isRequired && options.highlightRequiredQuestions && "is-required",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-question-id={question.id}>
      <div className="printable-question-header">
        {options.showQuestionNumbers && question.displayNumber && (
          <span className="printable-question-number">
            {question.displayNumber}.
          </span>
        )}

        <div className="printable-question-title-wrapper">
          <h3 className="printable-question-title">
            {question.question}
            {question.isRequired && options.showRequiredIndicator && (
              <span
                className="printable-question-required"
                aria-label="obrigatória"
              >
                {" "}
                *
              </span>
            )}
          </h3>
        </div>
      </div>

      {question.description && (
        <p className="printable-question-description">{question.description}</p>
      )}

      {question.hasInlineImage && question.inlineImageUrl && (
        <div className="printable-question-inline-image">
          <img
            src={question.inlineImageUrl}
            alt={question.inlineImageCaption || ""}
            className="printable-question-inline-image-img"
          />
          {question.inlineImageCaption && (
            <p className="printable-question-inline-image-caption">
              {question.inlineImageCaption}
            </p>
          )}
        </div>
      )}

      <div className="printable-question-body">
        {renderQuestionByType(question, options)}
      </div>
    </div>
  );
};

// Renderiza o corpo da questão de acordo com o tipo
function renderQuestionByType(
  question: PrintableQuestion,
  options: FormPrintOptions,
): React.ReactNode {
  switch (question.questionType) {
    // Questões de texto
    case "short_text":
    case "long_text":
    case "email":
    case "number":
      return <PrintableTextQuestion question={question} options={options} />;

    // Questões de escolha
    case "multiple_choice":
    case "checkboxes":
    case "dropdown":
      return <PrintableChoiceQuestion question={question} options={options} />;

    // Escalas
    case "linear_scale":
    case "rating":
      return <PrintableScaleQuestion question={question} options={options} />;

    // Grids
    case "multiple_choice_grid":
    case "checkbox_grid":
      return <PrintableGridQuestion question={question} options={options} />;

    // Data/Hora
    case "date":
    case "time":
      return (
        <PrintableDateTimeQuestion question={question} options={options} />
      );

    default:
      return (
        <div className="printable-question-unsupported">
          <p>Tipo de questão não suportado para impressão</p>
        </div>
      );
  }
}

export default PrintableFormQuestion;
PrintableFormQuestion.displayName = "PrintableFormQuestion";
