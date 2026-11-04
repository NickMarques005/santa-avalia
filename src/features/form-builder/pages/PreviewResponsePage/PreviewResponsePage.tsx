import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useRef } from "react";
import clsx from "clsx";
import styles from "./PreviewResponsePage.module.scss";
import { useFormBuilderTheme } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import BuilderVideoPlaybackProvider from "@/features/form-builder/components/BuilderVideoPlaybackProvider";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import useFormBuilderNavigation from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import PreviewResponseHeader from "./components/PreviewResponseHeader";
import { useResponseFormResult } from "@/app/contexts/local/response-form/ResponseFormResultContext";
import { useResponseScoringCalculations } from "@/app/contexts/local/response-form/ResponseScoringCalculationsContext";

const PreviewResponsePage: React.FC = () => {
  const { theme } = useFormBuilderTheme();
  const { currentForm, isLoading } = useCurrentBuildForm();
  const { navigateToFormPreview } = useFormBuilderNavigation();
  const sectionsWrapperRef = useRef<HTMLDivElement>(null);

  const { result, hasResult } = useResponseFormResult();
  const {
    getQuestionScore,
    showWeightsToEvaluator,
    isEnabled: isScoringEnabled,
  } = useResponseScoringCalculations();

  if (isLoading) {
    return (
      <FormBuilderLoaderBox
        size={120}
        loaderSize={50}
        message="Carregando resultado"
        showMessage={true}
      />
    );
  }

  const header = currentForm?.header;
  const sections = currentForm?.sections ?? [];

  return (
    <div
      className={clsx(
        styles.responseContainer,
        theme && `theme-${theme.color}`,
      )}
    >
      <PreviewResponseHeader />

      <div className={clsx(styles.responseContent, "theme-canvas-bg")}>
        <div className={styles.responseWrapper}>
          {!hasResult || result === null ? (
            <div className={styles.emptyState}>
              <EmptyStateFallback
                title="Nenhum resultado encontrado"
                description="Preencha e envie o formulário no preview para visualizar o resultado aqui."
                illustrationSrc={
                  images.state_images.illustrations.large_not_found
                }
                illustrationAlt="Nenhum resultado"
                size="medium"
                cta={
                  <Button
                    onClick={() =>
                      currentForm?.id && navigateToFormPreview(currentForm.id)
                    }
                  >
                    Ir para o Preview
                  </Button>
                }
                showCircularBackground
                circularBackgroundClassName={styles.customCircularBackground}
              />
            </div>
          ) : (
            <BuilderVideoPlaybackProvider>
            <FormResponseRenderer
              pageContentRef={sectionsWrapperRef}
              header={header}
              sections={sections}
              responses={result.responses}
              onResponseChange={() => {
                /* read-only */
              }}
              onSubmit={() => {
                /* read-only */
              }}
              onClear={() => {
                /* read-only */
              }}
              themeColor={theme?.color}
              readOnly={true}
              showProgressBar={false}
              scoringEnabled={isScoringEnabled}
              showWeightsToEvaluator={showWeightsToEvaluator}
              getQuestionScore={getQuestionScore}
              scoringData={result.scoringData}
              onScoringChange={() => {
                /* read-only */
              }}
              showValidation={false}
              validationErrors={[]}
              validationErrorMap={{}}
              scoreResult={result.scoreResult}
            />
            </BuilderVideoPlaybackProvider>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreviewResponsePage;
