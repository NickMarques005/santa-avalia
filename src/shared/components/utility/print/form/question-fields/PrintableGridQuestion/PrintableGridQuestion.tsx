import React from "react";
import { PrintableGridQuestionProps } from "./types";
import "@/shared/styles/components/print/form-print.scss";

// Renderiza questões de grid (multiple_choice_grid, checkbox_grid)
export const PrintableGridQuestion: React.FC<PrintableGridQuestionProps> = ({
  question,
}) => {
  if (!question.grid || !question.grid.rows || !question.grid.cols) {
    return <p className="printable-question-no-grid">Grid não definido</p>;
  }

  const { rows, cols } = question.grid;
  const isMultipleChoice = question.questionType === "multiple_choice_grid";

  return (
    <div className="printable-grid">
      <table className="printable-grid-table">
        <thead>
          <tr>
            <th className="printable-grid-header-empty" />
            {cols.map((col, index) => (
              <th key={index} className="printable-grid-header-col">
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="printable-grid-row">
              <td className="printable-grid-row-label">{row}</td>

              {cols.map((_, colIndex) => (
                <td key={colIndex} className="printable-grid-cell">
                  <span
                    className={`printable-grid-marker ${
                      isMultipleChoice
                        ? "printable-grid-marker-radio"
                        : "printable-grid-marker-checkbox"
                    }`}
                    aria-label={isMultipleChoice ? "Círculo" : "Quadrado"}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PrintableGridQuestion;
PrintableGridQuestion.displayName = "PrintableGridQuestion";
