import React, { useCallback } from "react";
import clsx from "clsx";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { getFormSettingsMaxScore } from "@/app/stores/form-builder/helpers/form-query.helpers";
import { syncSectionsWeightUpdatedToYDoc } from "@/app/stores/form-builder/middlewares/yjsSync.middleware";
import { recordHistory } from "@/app/stores/form-builder/middlewares/history.middleware";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import {
  questionHasChoiceWeights,
  questionHasGridWeights,
} from "@/features/form/types/form-question-config.types";
import {
  canQuestionHaveWeight,
  getQuestionScoringType,
} from "@/shared/lib/scoring/compability";
import { scrollBuilderItemIntoView } from "@/features/form-builder/helpers/builder/builderDataAttributes.helper";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";
import { useWeightsOverviewDraft } from "@/features/form-builder/hooks/scoring/useWeightsOverviewDraft";
import { useUnsavedChangesGuard } from "@/shared/hooks/confirmation/useUnsavedChangesGuard";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { TbAdjustmentsHorizontal } from "react-icons/tb";
import SectionWeightCard from "./components/SectionWeightCard";
import QuestionWeightCard from "./components/QuestionWeightCard";
import { WeightsOverviewFloatingPanelProps } from "./types";
import styles from "./WeightsOverviewFloatingPanel.module.scss";

const WeightsOverviewFloatingPanel: React.FC<
  WeightsOverviewFloatingPanelProps
> = ({ isOpen, onClose, themeColor = "blue" }) => {
  const sections = useFormBuilderStore((state) => state.sections.sections);
  const formSettings = useFormBuilderStore((state) => state.settings.settings);
  const setSections = useFormBuilderStore((state) => state.setSections);
  const saveChanges = useFormBuilderStore((state) => state.saveChanges);
  const selectItem = useFormBuilderStore((state) => state.selectItem);
  const formMaxScore = getFormSettingsMaxScore(formSettings);

  const { openGridWeightsEditor, openChoiceWeightsEditor, openRubricEditor } =
    useBuilderScoring();

  const {
    draftSections,
    hasChanges,
    setSectionWeight,
    toggleSectionWeight,
    clearSectionManualLock,
    distributeSectionQuestionsEqually,
    setQuestionWeight,
    toggleQuestionWeight,
    clearQuestionManualLock,
    reset,
  } = useWeightsOverviewDraft(isOpen, sections, formMaxScore);

  const handleNavigate = useCallback(
    (id: string, type: "section" | "question", sectionId: string | null) => {
      selectItem({ id, type, sectionId });
      onClose();
      requestAnimationFrame(() => {
        scrollBuilderItemIntoView(id, type, { block: "center" });
      });
    },
    [selectItem, onClose],
  );

  const performClose = useCallback(() => {
    reset();
    onClose();
  }, [reset, onClose]);

  const { requestClose } = useUnsavedChangesGuard({
    hasUnsavedChanges: hasChanges,
    onConfirmDiscard: performClose,
    onCloseFallback: performClose,
    description:
      "Você tem alterações de pesos não salvas. Se fechar agora, tudo será descartado.",
  });

  const handleSave = useCallback(async () => {
    const changedSectionIds = draftSections
      .filter((draft) => {
        const original = sections.find((s) => s.id === draft.id);
        return JSON.stringify(draft) !== JSON.stringify(original);
      })
      .map((s) => s.id);

    if (changedSectionIds.length === 0) {
      onClose();
      return;
    }

    setSections(draftSections);
    syncSectionsWeightUpdatedToYDoc(
      useFormBuilderStore.getState(),
      changedSectionIds,
    );
    recordHistory(
      useFormBuilderStore.getState(),
      "bulkUpdateWeights",
      [changedSectionIds],
      undefined,
    );

    await saveChanges();
    onClose();
  }, [draftSections, sections, setSections, saveChanges, onClose]);

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={requestClose}
      size="md"
      maxHeight="90vh"
      className={clsx(styles.panel, themeColor && `theme-${themeColor}`)}
      contentClassName={styles.panelContent}
      overlayDismissible={!hasChanges}
    >
      <FloatingPanelHeader
        title="Gerenciar Pesos"
        subtitle="Cada seção é um critério da avaliação. Ajuste os pesos das seções e das questões pontuáveis em um só lugar"
        onClose={requestClose}
        hasUnsavedChanges={hasChanges}
        icon={TbAdjustmentsHorizontal}
        badge={{
          label: "Nota máxima do formulário:",
          value: `${formatPoints(formMaxScore)} pontos`,
        }}
      />

      <FloatingPanelContent>
        <div className={styles.list}>
          {draftSections.map((section) => {
            const questions = section.content
              .filter(isFormQuestion)
              .filter((question) =>
                canQuestionHaveWeight(question.questionType),
              );

            return (
              <div key={section.id} className={styles.sectionGroup}>
                <SectionWeightCard
                  section={section}
                  themeColor={themeColor}
                  hasManualLock={section.weight?.manuallySetAt !== undefined}
                  onToggle={(enabled) =>
                    toggleSectionWeight(section.id, enabled)
                  }
                  onPercentageChange={(percentage) =>
                    setSectionWeight(section.id, percentage)
                  }
                  onNavigate={() => handleNavigate(section.id, "section", null)}
                  onDistributeQuestionsEqually={() =>
                    distributeSectionQuestionsEqually(section.id)
                  }
                  onClearManualLock={() => clearSectionManualLock(section.id)}
                />

                {questions.length > 0 && (
                  <div className={styles.questionsList}>
                    {questions.map((question) => {
                      const scoringType = getQuestionScoringType(
                        question.questionType,
                      );

                      // Atalhos fecham este painel SEM confirmação (mesmo
                      // critério de "Navegar até item") — evita que o
                      // rascunho local deste painel, ao ser salvo depois,
                      // sobrescreva com valores desatualizados uma edição
                      // feita diretamente no store real por esses editores
                      // específicos.
                      const editorShortcut = questionHasGridWeights(question)
                        ? {
                            label: "Configurar pesos da grade",
                            onOpen: () => {
                              onClose();
                              openGridWeightsEditor(section.id, question.id);
                            },
                          }
                        : questionHasChoiceWeights(question)
                          ? {
                              label: "Configurar pesos das opções",
                              onOpen: () => {
                                onClose();
                                openChoiceWeightsEditor(
                                  section.id,
                                  question.id,
                                );
                              },
                            }
                          : scoringType === "manual"
                            ? {
                                label: "Configurar rubrica",
                                onOpen: () => {
                                  onClose();
                                  openRubricEditor(section.id, question.id);
                                },
                              }
                            : undefined;

                      return (
                        <QuestionWeightCard
                          key={question.id}
                          question={question}
                          themeColor={themeColor}
                          hasManualLock={
                            question.weight?.manuallySetAt !== undefined
                          }
                          onToggle={(enabled) =>
                            toggleQuestionWeight(
                              section.id,
                              question.id,
                              enabled,
                            )
                          }
                          onPercentageChange={(percentage) =>
                            setQuestionWeight(
                              section.id,
                              question.id,
                              percentage,
                            )
                          }
                          onNavigate={() =>
                            handleNavigate(question.id, "question", section.id)
                          }
                          onClearManualLock={() =>
                            clearQuestionManualLock(section.id, question.id)
                          }
                          editorShortcut={editorShortcut}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          scheme="neutral"
          variant="ghost"
          onClick={requestClose}
          size="md"
          radius="pill"
          className="theme-secondary-btn"
        >
          Cancelar
        </Button>
        <Button
          scheme="neutral"
          variant="ghost"
          onClick={handleSave}
          disabled={!hasChanges}
          size="md"
          radius="pill"
          className="theme-primary-btn"
        >
          Salvar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default WeightsOverviewFloatingPanel;
