import React from "react";
import AnswerValidationFeature from "./AnswerValidationFeature";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";
import type { BuilderQuestionConfig } from "@/features/form-builder/types/builder-config.types";
import type { QuestionValidationConfig } from "@/features/form/types/form-question-config.types";

interface QuestionValidationSlotProps {
  sectionId: string;
  fieldConfig: BuilderQuestionConfig;
  isSelected: boolean;
  themeColor?: string;
}

// Painel "Validação da resposta" dos builder fields sem editor próprio de validação: só aparece com a questão
// selecionada e a feature "validation" ligada no menu da questão.
const QuestionValidationSlot: React.FC<QuestionValidationSlotProps> = ({
  sectionId,
  fieldConfig,
  isSelected,
  themeColor,
}) => {
  const { hasFeature } = useFormContentFeature();
  const { updateQuestion } = useBuilderFormActions();

  if (!isSelected || !hasFeature(fieldConfig.id, "validation")) return null;

  return (
    <AnswerValidationFeature
      question={fieldConfig as any}
      themeColor={themeColor}
      onValidationChange={(validation) =>
        updateQuestion(sectionId, fieldConfig.id, {
          validation: validation as QuestionValidationConfig,
        })
      }
    />
  );
};

export default QuestionValidationSlot;
