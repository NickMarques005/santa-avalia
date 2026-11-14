import React from "react";
import { ResponseFormProviderGroupProps } from "./types";

// Data providers — topo da hierarquia
import { ResponseFormDataProvider } from "../ResponseFormDataContext";
import { ResponseScoringDataProvider } from "../ResponseScoringDataContext";

// Feature providers
import { QuestionShuffleProvider } from "../QuestionShuffleContext";
import { FormSectionEndActionProvider } from "../FormSectionEndActionContext";
import { ResponseScoringCalculationsProvider } from "../ResponseScoringCalculationsContext";
import { SubmitWithScoringProvider } from "../SubmitWithScoringContext";
import { ResponseFormCleaningProvider } from "../ResponseFormCleaningContext";
import { ResponseFormValidationProvider } from "../ResponseFormValidationContext";
import { QuestionNumberingProvider } from "../QuestionNumberingContext";
import { QuestionPaginationProvider } from "../QuestionPaginationContext";
import { FormProgressBarProvider } from "../FormProgressBarContext";
import { AutoSaveProvider } from "../AutoSaveContext";
import { SubmitConfirmationProvider } from "../SubmitConfirmationContext";
import { ResponseFormResultProvider } from "../ResponseFormResultContext";
import { ActiveSectionsGate } from "./ActiveSectionsGate";
import { resolveGradeMode, resolveMaxScore } from "@/shared/lib/scoring/gradeMode";

/**
 * ResponseFormProviderGroup
 *
 * Monta toda a árvore de providers necessária para renderizar
 * um formulário de resposta (preview ou real).
 */
export const ResponseFormProviderGroup: React.FC<ResponseFormProviderGroupProps> = ({
  sections,
  features,
  formSettings,
  scoringConfig,
  formId,
  isPreview = false,
  initialResponses,
  initialScoringData,
  initialGeneralComment,
  onAutoSave,
  autoSaveDebounceMs = 1500,
  clearAutoSave,
  markAsSaved,
  onSubmit,
  shuffleSeed,
  onResponseChange,
  children,
}) => {
  return (
    /* 1. Estado do resultado das respostas */
    <ResponseFormResultProvider formId={formId}>
      {/* 2. Estado das respostas */}
      <ResponseFormDataProvider
        initialResponses={initialResponses}
        onResponseChange={onResponseChange}
      >
        {/* 3. Dados brutos de scoring */}
        <ResponseScoringDataProvider
          initialScoringData={initialScoringData}
        >
          {/* 3.1 Lógica condicional: daqui para baixo só existe o que o respondente vê (seções percorridas, perguntas visíveis) */}
          <ActiveSectionsGate sections={sections}>
          {(activeSections) => (
          /* 4. Embaralhamento determinístico de questões */
          <QuestionShuffleProvider
            sections={activeSections}
            logicSections={sections}
            isEnabled={features.shuffleQuestions}
            seed={shuffleSeed}
          >
            {/* 5. Ação ao fim de seção */}
            <FormSectionEndActionProvider sections={activeSections}>
              {/* 6. Cálculos de scoring derivados — consome contexts 1 e 2 */}
              <ResponseScoringCalculationsProvider
                formId={formId}
                sections={sections}
                formSettings={formSettings}
                scoringConfig={scoringConfig}
                isPreview={isPreview}
              >
                {/* 7. Limpeza do formulário */}
                <ResponseFormCleaningProvider
                  onClear={clearAutoSave}
                  requireConfirmation={true}
                  isPreview={isPreview}
                >
                  {/* 8. Validação de campos obrigatórios */}
                  <ResponseFormValidationProvider sections={activeSections}>

                    {/* 9. Numeração de questões */}
                    <QuestionNumberingProvider
                      sections={activeSections}
                      isEnabled={features.showQuestionNumbers}
                    >
                      {/* 10. Paginação one-question-per-page */}
                      <QuestionPaginationProvider
                        sections={activeSections}
                        isEnabled={features.oneQuestionPerPage}
                      >
                        {/* 11. Barra de progresso de seção */}
                        <FormProgressBarProvider
                          sections={activeSections}
                          isEnabled={features.showSectionProgress}
                        >
                          {/* 12. Auto-save com debounce — consome responses via context */}
                          <AutoSaveProvider
                            isEnabled={features.autoSaveDraft}
                            onSave={onAutoSave}
                            debounceMs={autoSaveDebounceMs}
                          >
                            {/* 13. Confirmação de submit */}
                            <SubmitConfirmationProvider
                              isEnabled={features.confirmBeforeSubmit}
                            >
                              {/* 14. Submit com scoring */}
                              <SubmitWithScoringProvider
                                formId={formId}
                                sections={sections}
                                isPreview={isPreview}
                                gradeMode={resolveGradeMode(formSettings)}
                                maxScore={resolveMaxScore(formSettings)}
                                generalCommentEnabled={formSettings.evaluation?.allowGeneralComment !== false}
                                initialGeneralComment={initialGeneralComment}
                                clearAutoSave={clearAutoSave}
                                markAsSaved={markAsSaved}
                                onSubmit={onSubmit}
                              >
                                {children}
                              </SubmitWithScoringProvider>
                            </SubmitConfirmationProvider>
                          </AutoSaveProvider>
                        </FormProgressBarProvider>
                      </QuestionPaginationProvider>
                    </QuestionNumberingProvider>
                  </ResponseFormValidationProvider>
                </ResponseFormCleaningProvider>
              </ResponseScoringCalculationsProvider>
            </FormSectionEndActionProvider>
          </QuestionShuffleProvider>
          )}
          </ActiveSectionsGate>
        </ResponseScoringDataProvider>
      </ResponseFormDataProvider >
    </ResponseFormResultProvider>
  );
};

ResponseFormProviderGroup.displayName = "ResponseFormProviderGroup";