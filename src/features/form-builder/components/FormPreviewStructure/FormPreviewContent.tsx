import { useMemo } from "react";
import { Outlet } from "react-router-dom";
import {
  FormResponses,
  QuestionResponseValue,
} from "@/shared/types/features/form/form.response.types";
import { useResponseAppFormNavigation } from "@/shared/hooks/app-form/useResponseAppFormNavigation";
import { useResponseFormFeatures } from "@/shared/hooks/app-form/useResponseFormFeatures";
import { useQuestionShuffle } from "@/app/contexts/local/response-form/QuestionShuffleContext";
import { useFormSectionEndAction } from "@/app/contexts/local/response-form/FormSectionEndActionContext";
import { useSubmitWithScoring } from "@/app/contexts/local/response-form/SubmitWithScoringContext";
import PreviewPanelsGroup from "../PreviewPanelsGroup";

interface FormPreviewContentProps {
  responses: FormResponses;
  updateResponse: (questionId: string, value: QuestionResponseValue) => void;
}

export const FormPreviewContent: React.FC<FormPreviewContentProps> = ({
  responses,
  updateResponse,
}) => {
  const { shuffledSections } = useQuestionShuffle();
  const { features } = useResponseFormFeatures();
  const { formEndInfo } = useFormSectionEndAction();

  const {
    isSubmitting,
    isSubmitSuccess,
    requiresJustification,
    scoreResult,
    resetFormSuccess: baseResetFormSuccess,
  } = useSubmitWithScoring();

  const navigationMode = features.oneQuestionPerPage ? "pagination" : "section";

  const {
    sectionNavigation,
    questionNavigation,
    reset: resetNavigation,
  } = useResponseAppFormNavigation({
    sections: shuffledSections,
    mode: navigationMode,
    formEndInfo,
  });

  const resetFormSuccess = useMemo(() => {
    return () => {
      baseResetFormSuccess();
      resetNavigation();
    };
  }, [baseResetFormSuccess, resetNavigation]);

  const outletContext = useMemo(
    () => ({
      responses,
      updateResponse,
      isSubmitting,
      isSubmitSuccess,
      resetFormSuccess,
      requiresJustification,
      scoreResult,
      sectionNavigation,
      questionNavigation,
      shuffledSections,
    }),
    [
      responses,
      updateResponse,
      isSubmitting,
      isSubmitSuccess,
      resetFormSuccess,
      requiresJustification,
      scoreResult,
      sectionNavigation,
      questionNavigation,
      shuffledSections,
    ],
  );

  return (
    <>
      <Outlet context={outletContext} />
      <PreviewPanelsGroup />
    </>
  );
};

FormPreviewContent.displayName = "FormPreviewContent";
