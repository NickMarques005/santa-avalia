import { useMemo } from "react";
import { Outlet } from "react-router-dom";
import { useResponseFormData } from "@/app/contexts/local/response-form/ResponseFormDataContext";
import { useResponseAppFormNavigation } from "@/shared/hooks/app-form/useResponseAppFormNavigation";
import { useResponseFormFeatures } from "@/shared/hooks/app-form/useResponseFormFeatures";
import { useQuestionShuffle } from "@/app/contexts/local/response-form/QuestionShuffleContext";
import { useFormSectionEndAction } from "@/app/contexts/local/response-form/FormSectionEndActionContext";
import { useSubmitWithScoring } from "@/app/contexts/local/response-form/SubmitWithScoringContext";
import { ResponseFormHandlerOutletContext } from "./useResponseFormHandlerContext";
import { ResponseFormHandlerComponentProps } from "./types";

/**
 * ResponseFormHandlerComponent
 *
 * Responsabilidade: compor o context do Outlet a partir dos providers
 * já montados acima na árvore e disponibilizá-lo para as rotas filhas.
 */
export const ResponseFormHandlerComponent: React.FC<ResponseFormHandlerComponentProps> = ({
  extraContent,
}) => {
  const { responses, updateResponse } = useResponseFormData();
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

  const resetFormSuccess = useMemo(
    () => () => {
      baseResetFormSuccess();
      resetNavigation();
    },
    [baseResetFormSuccess, resetNavigation]
  );

  const outletContext = useMemo<ResponseFormHandlerOutletContext>(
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
    ]
  );

  return (
    <>
      <Outlet context={outletContext} />
      {extraContent}
    </>
  );
};

ResponseFormHandlerComponent.displayName = "ResponseFormHandlerComponent";