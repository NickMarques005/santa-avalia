import { PrintableScaleQuestionProps } from "./types";
import "@/shared/styles/components/print/form-print.scss";

// Renderiza questões de escala (linear_scale, rating)
export const PrintableScaleQuestion: React.FC<PrintableScaleQuestionProps> = ({
  question,
}) => {
  if (!question.scale) {
    return <p className="printable-question-no-scale">Escala não definida</p>;
  }

  const { min, max, minLabel, maxLabel } = question.scale;
  const isLinearScale = question.questionType === "linear_scale";
  const isRating = question.questionType === "rating";

  // Linear Scale - renderiza escala numérica
  if (isLinearScale) {
    const range = Array.from({ length: max - min + 1 }, (_, i) => min + i);

    return (
      <div className="printable-scale-linear">
        {(minLabel || maxLabel) && (
          <div className="printable-scale-labels">
            {minLabel && (
              <span className="printable-scale-label-min">{minLabel}</span>
            )}
            {maxLabel && (
              <span className="printable-scale-label-max">{maxLabel}</span>
            )}
          </div>
        )}

        {/* Escala numérica */}
        <div className="printable-scale-numbers">
          {range.map((value) => (
            <div key={value} className="printable-scale-item">
              <span className="printable-scale-marker" aria-label="Círculo" />
              <span className="printable-scale-value">{value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Rating - renderiza estrelas/corações
  if (isRating) {
    const range = Array.from({ length: max }, (_, i) => i + 1);

    return (
      <div className="printable-scale-rating">
        <div className="printable-scale-stars">
          {range.map((value) => (
            <span
              key={value}
              className="printable-scale-star"
              aria-label={`Estrela ${value}`}
            >
              ☆
            </span>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default PrintableScaleQuestion;
PrintableScaleQuestion.displayName = "PrintableScaleQuestion";
