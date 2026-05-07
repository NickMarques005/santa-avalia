import React from "react";
import { QuestionFeatureRendererProps } from "./types";
import ValidationFeature from "../ValidationFeature";
import RandomizeOptionsFeature from "../RandomizeOptionsFeature";
import LimitOneResponseFeature from "../LimitOneResponseFeature";
import DateTimeFeature from "../DateTimeFeature";

const QuestionFeatureRenderer: React.FC<QuestionFeatureRendererProps> = ({
  questionType,
  activeFeatures,
  validation,
  dateConfig,
  onValidationChange,
  theme = "blue",
}) => {
  // Não renderiza nada se não houver features ativas (exceto descrição)
  const relevantFeatures = activeFeatures.filter((f) => f !== "description");
  if (relevantFeatures.length === 0) return null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        marginTop: "0.75rem",
      }}
    >
      {activeFeatures.includes("validation") &&
        (questionType === "short_text" || questionType === "long_text") &&
        onValidationChange && (
          <ValidationFeature
            validation={validation}
            onValidationChange={onValidationChange}
            themeColor={theme}
          />
        )}

      {activeFeatures.includes("randomizeOptions") &&
        (questionType === "multiple_choice" ||
          questionType === "checkboxes" ||
          questionType === "dropdown") && (
          <RandomizeOptionsFeature themeColor={theme} />
        )}

      {activeFeatures.includes("randomizeOptions") &&
        (questionType === "multiple_choice_grid" ||
          questionType === "checkbox_grid") && (
          <RandomizeOptionsFeature themeColor={theme} />
        )}

      {activeFeatures.includes("limitOneResponsePerColumn") &&
        (questionType === "multiple_choice_grid" ||
          questionType === "checkbox_grid") && (
          <LimitOneResponseFeature themeColor={theme} />
        )}

      {activeFeatures.includes("includeTime") && questionType === "date" && (
        <DateTimeFeature includeTime={dateConfig?.includeTime} theme={theme} />
      )}
    </div>
  );
};

export default QuestionFeatureRenderer;
