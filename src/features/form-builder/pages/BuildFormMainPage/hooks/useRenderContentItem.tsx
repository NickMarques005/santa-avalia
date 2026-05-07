import { useMemo } from "react";
import { FormContent, FormQuestion } from "@/shared/types/features/form/form-content.types";

import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { FormFieldBuilderRegistry } from "../components/fields/form-field-builder-registry";

interface UseRenderContentItemParams {
  sectionId: string;
  content: FormContent;
  themeColor: FormThemeColor;
  isSelected: boolean;
}

// Renderização do conteúdo específico de cada tipo de item dentro de uma seção no form builder (question, titleDescription e image)
export const useRenderContentItem = ({
  sectionId,
  content,
  isSelected,
  themeColor,
}: UseRenderContentItemParams) => {

  const questionFieldContent = useMemo(() => {
    if (content.type !== "question") return null;

    const question = content as FormQuestion;
    const FieldComponent = FormFieldBuilderRegistry[question.questionType];

    if (!FieldComponent) {
      console.warn(`Campo desconhecido: ${question.questionType}`);
      return null;
    }

    return (
      <FieldComponent
        sectionId={sectionId}
        fieldConfig={question}
        isRequired={question.isRequired}
        themeColor={themeColor}
        isSelected={isSelected}
        preview={false}
      />
    );
  }, [sectionId, content, themeColor, isSelected]);

  return {
    questionFieldContent,
  };
};