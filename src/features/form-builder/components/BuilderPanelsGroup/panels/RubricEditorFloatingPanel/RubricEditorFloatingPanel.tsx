import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useMemo, useCallback } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import CustomCheckboxField from "@/shared/components/controls/input/CustomCheckboxField";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import UnsavedBadge from "@/shared/components/primitives/badge/UnsavedBadge";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import RubricLevelItem from "./components/RubricLevelItem";
import RubricDndContextWrapper from "./components/RubricDndContextWrapper";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import clsx from "clsx";
import styles from "./RubricEditorFloatingPanel.module.scss";
import { RubricEditorFloatingPanelProps } from "./types";
import { FORM_THEME_COLORS } from "@/features/form-builder/constants/form.theme.map.colors";
import { useRubricEditorState } from "@/features/form-builder/hooks/scoring/useRubricEditorState";
import { useRubricEditorSave } from "@/features/form-builder/hooks/saving/useRubricEditorSave";
import { useRubricItemsCollapsingBehavior } from "@/features/form-builder/hooks/collapse-expand/useRubricItemCollapsingBehavior";
import { useRubricDndHandling } from "@/features/form-builder/hooks/builder-drag/useRubricDndHandling";
import { useRubricDragOverlay } from "./hooks/useRubricDragOverlay";
import { useRubricHandlers } from "./hooks/useRubricHandlers";
import { useRestrictedDragContainer } from "@/shared/hooks/ui/drag/useRestrictedDragContainer";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { TbListCheck, TbPlus } from "react-icons/tb";
import { LuChevronsDown, LuChevronsUp, LuX } from "react-icons/lu";

const RubricEditorFloatingPanel: React.FC<RubricEditorFloatingPanelProps> = ({
  isOpen,
  onClose,
  themeColor = "blue",
}) => {
  const { editingRubric } = useBuilderScoring();
  const sections = useFormBuilderStore((state) => state.sections.sections);

  // Carrega dados da questão atual
  const currentQuestion = useMemo(() => {
    if (!editingRubric) return null;
    const section = sections.find((s) => s.id === editingRubric.sectionId);
    if (!section) return null;
    const question = section.content.find(
      (c) => c.id === editingRubric.questionId,
    );
    return question && isFormQuestion(question) ? question : null;
  }, [editingRubric, sections]);
  const maxPoints = currentQuestion?.weight?.maxPoints ?? 0;
  const currentRubric = currentQuestion?.rubric;

  // Estado local do painel
  const {
    localState,
    hasChanges,
    canSave: canSaveChanges,
    canRemoveLevels,
    validationErrors,
    setEnabled,
    setRequireJustification,
    updateLevel,
    addLevel,
    removeLevel,
    reorderLevels,
    resetToInitial,
  } = useRubricEditorState({
    isOpen,
    initialEnabled: currentRubric?.enabled ?? false,
    initialLevels: currentRubric?.levels || [],
    initialRequireJustification: currentRubric?.requireJustification ?? false,
    maxPoints,
  });

  // Hook de salvamento
  const { saveChanges, isSaving } = useRubricEditorSave({
    sectionId: editingRubric?.sectionId || "",
    questionId: editingRubric?.questionId || "",
    onSuccess: onClose,
    onError: (error) => {
      console.error("Erro ao salvar rubrica:", error);
    },
  });

  // Hook de collapse dos itens de rubrica
  const levelIds = useMemo(
    () => localState.levels.map((l) => l.id),
    [localState.levels],
  );
  const collapseControl = useRubricItemsCollapsingBehavior(levelIds, false);

  // Hook de lógica DND
  const dndLogic = useRubricDndHandling({
    levels: localState.levels,
    onReorder: reorderLevels,
    onDragStart: collapseControl.collapseAll,
  });

  // Hook de drag overlay (simplificado)
  const { renderDragOverlay, getOverlayHeight } = useRubricDragOverlay({
    levels: localState.levels,
    themeColor,
    activeId: dndLogic.activeId,
  });

  // Hook de restrição de drag ao container
  const { containerRef, modifiers } = useRestrictedDragContainer({
    restrictVertical: true,
    containerPadding: 8,
    enabled: true,
  });

  // Hook de handlers
  const {
    handleUpdateLevel,
    handleAddLevel,
    handleRemoveLevel,
    handleToggleJustification,
    handleEnableRubric,
    handleDisableRubric,
  } = useRubricHandlers({
    updateLevel,
    addLevel,
    removeLevel,
    setEnabled,
    setRequireJustification,
    maxPoints,
    levelsLength: localState.levels.length,
  });

  // Handler de fechamento
  const handleClose = useCallback(() => {
    if (hasChanges) {
      const confirm = window.confirm(
        "Você tem alterações não salvas. Deseja descartar?",
      );
      if (!confirm) return;
    }
    resetToInitial();
    onClose();
  }, [hasChanges, resetToInitial, onClose]);

  // Handler de salvamento
  const handleSave = useCallback(async () => {
    if (!canSaveChanges) return;
    await saveChanges(localState);
  }, [canSaveChanges, saveChanges, localState]);
  if (!editingRubric || !currentQuestion) {
    return null;
  }
  const currentThemeColorHex = FORM_THEME_COLORS[themeColor];
  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      size="sm"
      maxHeight="90vh"
      className={clsx(styles.customPanel, themeColor && `theme-${themeColor}`)}
      contentClassName={styles.customPanelContent}
      overlayDismissible={!hasChanges}
    >
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.headerTitleContainer}>
              <h2 className={styles.title}>Editor de Rubrica</h2>
              <p className={styles.subtitle}>
                Configure os níveis de avaliação para esta questão
              </p>
            </div>

            <IconToggleButton
              icon={LuX}
              iconSize={20}
              ariaLabel="Fechar"
              variant="glass"
              scheme="neutral"
              size="md"
              onClick={handleClose}
            />
          </div>

          <div className={styles.questionInfo}>
            <TbListCheck size={16} color="#6b7280" />
            <span className={styles.questionTitle}>
              {currentQuestion.question || "Questão sem título"}
            </span>
            {hasChanges && <UnsavedBadge />}
          </div>
          <div className={clsx(styles.maxPointsInfo, "theme-badge-soft")}>
            <span className={styles.maxPointsLabel}>Pontuação máxima:</span>
            <span className={styles.maxPointsValue}>
              {formatPoints(maxPoints)} pontos
            </span>
          </div>
        </header>

        {/* Content */}
        <div className={styles.content}>
          {!localState.enabled ? (
            <div className={styles.emptyState}>
              <TbListCheck size={48} color="#9ca3af" />
              <p className={styles.emptyTitle}>Nenhuma rubrica configurada</p>
              <p className={styles.emptyDescription}>
                Crie níveis de avaliação para orientar os avaliadores sobre como
                pontuar esta questão
              </p>
              <Button
                leftIcon={TbPlus}
                onClick={handleEnableRubric}
                disabled={isSaving}
                size="md"
                radius="pill"
                className={"theme-primary-btn"}
              >
                Criar rubrica
              </Button>
            </div>
          ) : (
            <>
              {/* Erros de consistência entre as faixas e a nota da questão */}
              {validationErrors.length > 0 && (
                <InfoMessage dismissible={false}
                  description={validationErrors.join(" ")}
                  variant="error"
                  hasIcon
                />
              )}

              {/* Botão colapsar/expandir todos */}
              {localState.levels.length > 1 && (
                <div className={styles.collapseAllContainer}>
                  <Button
                    scheme="neutral"
                    variant="ghost"
                    leftIcon={
                      collapseControl.allCollapsed
                        ? LuChevronsDown
                        : LuChevronsUp
                    }
                    onClick={() =>
                      collapseControl.setAllCollapsed(
                        !collapseControl.allCollapsed,
                      )
                    }
                    disabled={isSaving}
                    size="sm"
                    className="theme-secondary-btn"
                  >
                    {collapseControl.allCollapsed
                      ? "Expandir todos"
                      : "Colapsar todos"}
                  </Button>
                </div>
              )}

              {/* Lista de níveis com DND */}
              <RubricDndContextWrapper
                dndLogic={dndLogic}
                renderDragOverlay={renderDragOverlay}
                containerRef={containerRef}
                modifiers={modifiers}
              >
                {localState.levels.map((level, index) => (
                  <RubricLevelItem
                    key={level.id}
                    level={level}
                    index={index}
                    maxPoints={maxPoints}
                    onUpdate={handleUpdateLevel}
                    onRemove={handleRemoveLevel}
                    canRemove={canRemoveLevels}
                    isCollapsed={collapseControl.isCollapsed(level.id)}
                    onToggleCollapse={collapseControl.toggleItem}
                    themeColor={themeColor}
                    overlayHeight={getOverlayHeight()}
                  />
                ))}
              </RubricDndContextWrapper>

              {/* Botão adicionar nível */}
              <div className={styles.addLevelButtonContainer}>
                <Button
                  scheme="neutral"
                  variant="ghost"
                  leftIcon={TbPlus}
                  onClick={handleAddLevel}
                  disabled={isSaving}
                  size="md"
                  radius="pill"
                  width={"100%"}
                  className={"theme-primary-btn"}
                >
                  Adicionar nível
                </Button>
              </div>

              <BaseDivider />

              {/* Opções adicionais */}
              <div className={styles.additionalOptions}>
                <CustomCheckboxField
                  checked={localState.requireJustification}
                  onChange={handleToggleJustification}
                  label="Exigir justificativa ao avaliar"
                  labelFontSize="14px"
                  labelFontWeight={500}
                  labelColor="#374151"
                  checkboxPosition="left"
                  color={currentThemeColorHex}
                  gap="12px"
                  className={clsx(
                    "theme-choice-container",
                    localState.requireJustification
                      ? "theme-choice-selected"
                      : "",
                  )}
                  disabled={isSaving}
                />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <div className={styles.actionsContainer}>
            {localState.enabled && (
              <Button
                scheme="neutral"
                variant="ghost"
                onClick={handleDisableRubric}
                disabled={isSaving}
                size="md"
                radius="pill"
                className={"theme-secondary-btn"}
              >
                Remover rubrica
              </Button>
            )}
            <Button
              onClick={handleSave}
              disabled={!canSaveChanges || isSaving}
              size="md"
              radius="pill"
              className={"theme-primary-btn"}
            >
              {isSaving ? "Salvando..." : "Concluir"}
            </Button>
          </div>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default RubricEditorFloatingPanel;
