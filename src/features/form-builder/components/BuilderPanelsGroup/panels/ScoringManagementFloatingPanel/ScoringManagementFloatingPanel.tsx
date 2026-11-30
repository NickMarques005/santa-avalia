import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useMemo, useCallback, useEffect } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import UnsavedBadge from "@/shared/components/primitives/badge/UnsavedBadge";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { getThemeGradient } from "@/features/form-builder/constants/form.theme.map.gradient";
import clsx from "clsx";
import styles from "./ScoringManagementFloatingPanel.module.scss";
import { ScoringManagementFloatingPanelProps } from "./types";
import DefaultSection from "@/shared/components/composition/section/DefaultSection";
import { SCORING_MANAGEMENT_CONFIG } from "@/features/form-builder/constants/scoring-management.config";
import ScoringControlRenderer from "./components/ScoringControlRenderer/ScoringControlRenderer";
import { useScoringManagementState } from "@/features/form-builder/hooks/scoring/useScoringManagementState";
import PendingActionsPreview from "./components/PendingActionsPreview/PendingActionsPreview";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import { useScoringManagementSave } from "@/features/form-builder/hooks/saving/useScoringManagementSave";
import { useCollaboration } from "@/shared/hooks/collaboration/useCollaboration";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { TbWeight } from "react-icons/tb";
import { LuX } from "react-icons/lu";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

const SCORING_PRESENCE_OBJECT_ID = "scoring-panel";

const ScoringManagementFloatingPanel: React.FC<
  ScoringManagementFloatingPanelProps
> = ({ isOpen, onClose, themeColor = "blue" }) => {
  const { calculateFormTotalPoints, validateScoring } = useBuilderScoring();
  const sections = useFormBuilderStore((state) => state.sections.sections);
  const formData = useFormBuilderStore((state) => state.formData);
  const gradient = getThemeGradient(themeColor);
  const checkboxColor = getThemeColor(themeColor);

  // Presence genérico (Socket.io, mesmo padrão de Settings/Theme) — quem
  // mais tem este painel aberto agora. Especialmente útil aqui: diferente
  // de Settings, Scoring usa rascunho local + "Salvar" explícito (ver
  // `useScoringManagementState`), então duas pessoas salvando concorrente
  // pode sobrescrever uma à outra — o aviso de presença é o sinal que evita
  // isso, já que não há CRDT resolvendo automaticamente aqui.
  const collaborationEventId =
    formData?.type === "event" ? (formData.eventId ?? null) : null;
  const { entriesByObject, otherActiveActors, isSelfActive, announceStart, announceStop } =
    useCollaboration(collaborationEventId, "form-scoring");

  useEffect(() => {
    if (!isOpen) return;
    announceStart("scoring-panel", SCORING_PRESENCE_OBJECT_ID);
    return () => announceStop(SCORING_PRESENCE_OBJECT_ID);
  }, [isOpen, announceStart, announceStop]);

  // Estado local do painel (agora com ações pendentes)
  const {
    localState,
    hasChanges,
    hasPendingActions,
    setEnabled,
    setMaxScore,
    setAutoDistribute,
    addPendingAction,
    removePendingAction,
    resetToGlobal,
    canSave,
  } = useScoringManagementState(isOpen);

  const { error: showError } = useRequestToast();

  // Salvamento
  const { saveChanges, isSaving } = useScoringManagementSave({
    onSuccess: () => {
      onClose();
    },
    onError: () => {
      showError("Não foi possível salvar a pontuação. Tente novamente.");
    },
  });

  // Estatísticas (calculadas com base no estado GLOBAL, não local)
  const stats = useMemo(() => {
    const totalSections = sections.length;
    const sectionsWithWeight = sections.filter((s) => s.weight?.enabled).length;
    let totalQuestions = 0;
    let questionsWithWeight = 0;

    sections.forEach((section) => {
      const questions = section.content.filter((c) => c.type === "question");
      totalQuestions += questions.length;
      questionsWithWeight += questions.filter(
        (q) => q.type === "question" && q.weight?.enabled,
      ).length;
    });

    const totalPoints = calculateFormTotalPoints();
    const validation = validateScoring();

    return {
      totalSections,
      sectionsWithWeight,
      totalQuestions,
      questionsWithWeight,
      totalPoints,
      validation,
    };
  }, [sections, calculateFormTotalPoints, validateScoring]);

  // Handlers - agora atualizam o estado LOCAL
  const handlers = useMemo(
    () => ({
      onToggleScoring: (checked: boolean) => {
        setEnabled(checked);
      },
      onMaxScoreChange: (value: number) => {
        setMaxScore(value);
      },
      onMaxScoreBlur: () => {
        // Não faz nada - mudanças só aplicam ao salvar
      },
      onToggleAutoDistribute: () => {
        setAutoDistribute(!localState.autoDistribute);
      },
      // AÇÕES PENDENTES: apenas agendam para execução ao salvar
      onDistributeAll: () => {
        addPendingAction("distributeAll");
      },
      onNormalizeWeights: () => {
        addPendingAction("normalizeWeights");
      },
    }),
    [localState, setEnabled, setMaxScore, setAutoDistribute, addPendingAction],
  );

  // Estado para renderização - usa estado LOCAL
  const renderState = {
    scoringEnabled: localState.enabled,
    localMaxScore: localState.maxScore,
    config: {
      ...localState,
      scale: {
        min: 0,
        max: localState.maxScore,
      },
    },
    stats,
    gradient,
    checkboxColor,
  };

  // Verifica se seção deve ser exibida
  const shouldShowSection = useCallback(
    (section: (typeof SCORING_MANAGEMENT_CONFIG)[0]) => {
      if (!section.showWhen) return true;
      if (section.showWhen.condition === "always") return true;
      if (section.showWhen.condition === "scoring.enabled") {
        return localState.enabled === section.showWhen.value;
      }
      return true;
    },
    [localState.enabled],
  );

  // Handler de fechamento
  const handleClose = useCallback(() => {
    if (hasChanges) {
      const confirm = window.confirm(
        "Você tem alterações não salvas. Deseja descartar?",
      );
      if (!confirm) return;
    }
    resetToGlobal();
    onClose();
  }, [hasChanges, resetToGlobal, onClose]);

  // Handler de salvamento
  const handleSave = useCallback(async () => {
    if (!canSave()) return;
    await saveChanges(localState);
  }, [canSave, saveChanges, localState]);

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
              <h2 className={styles.title}>Critérios e Pesos</h2>
              <p className={styles.subtitle}>
                Cada seção do formulário é um critério da avaliação: o peso dela define quanto vale na nota final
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

          <div className={styles.headerBottom}>
            <div className={styles.scoringInfo}>
              <TbWeight size={18} color="#999" />
              <span className={styles.scoringStatus}>
                {localState.enabled ? "Sistema ativo" : "Sistema inativo"}
              </span>
              {hasChanges && <UnsavedBadge />}
            </div>

            {localState.enabled && (
              <div className={clsx(styles.maxScoreInfo, "theme-badge-soft")}>
                <span className={styles.maxScoreLabel}>Nota máxima:</span>
                <span className={styles.maxScoreValue}>
                  {formatPoints(localState.maxScore)} pontos
                </span>
              </div>
            )}
          </div>

          {otherActiveActors.length > 0 && (
            <CollaboratorStack
              otherActors={otherActiveActors}
              isSelfActive={isSelfActive}
              verb="também mexendo em Critérios e Pesos"
              className={styles.presenceStack}
            />
          )}
        </header>

        {/* Content */}
        <div className={styles.content}>
          {SCORING_MANAGEMENT_CONFIG.filter(shouldShowSection).map(
            (section, sectionIndex, visibleSections) => (
              <React.Fragment key={section.id}>
                <div
                  onFocus={() => announceStart("scoring-section", section.id)}
                  onBlur={() => announceStop(section.id)}
                >
                  {(entriesByObject.get(section.id) ?? []).length > 0 && (
                    <ObjectPresenceBadge
                      entries={entriesByObject.get(section.id) ?? []}
                      labelRenderer={(entry) =>
                        `${entry.actor.name} está em ${section.title}`
                      }
                    />
                  )}
                  <DefaultSection
                    title={section.title}
                    icon={section.icon}
                    iconColor={section.iconColor}
                    iconSize={section.iconSize}
                  >
                    {section.controls.map((control) => (
                      <ScoringControlRenderer
                        key={control.id}
                        control={control}
                        state={renderState}
                        handlers={handlers}
                      />
                    ))}
                  </DefaultSection>
                </div>

                {sectionIndex < visibleSections.length - 1 && (
                  <BaseDivider margin="4px 0" />
                )}
              </React.Fragment>
            ),
          )}
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          {/* Preview de ações pendentes */}
          {hasPendingActions && (
            <PendingActionsPreview
              actions={localState.pendingActions}
              onRemove={removePendingAction}
              className={styles.pendingActions}
            />
          )}

          <div className={styles.actionsContainer}>
            <Button
              scheme="neutral"
              variant="ghost"
              onClick={handleClose}
              disabled={isSaving}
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
              disabled={!canSave() || isSaving}
              size="md"
              radius="pill"
              className="theme-primary-btn"
            >
              {isSaving ? "Salvando..." : "Salvar"}
            </Button>
          </div>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default ScoringManagementFloatingPanel;
