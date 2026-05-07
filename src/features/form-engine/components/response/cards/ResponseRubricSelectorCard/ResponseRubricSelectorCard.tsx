import React from "react";
import clsx from "clsx";
import styles from "./ResponseRubricSelectorCard.module.scss";
import { ResponseRubricSelectorCardProps } from "./types";
import SelectableCard from "@/shared/components/controls/toggle/button/SelectableCard";
import CustomTextAreaField from "@/shared/components/controls/textarea/CustomTextAreaField";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import {
  TbAlertCircle,
  TbClipboardCheck,
  TbInfoCircle,
  TbMessage,
  TbMinus,
} from "react-icons/tb";
import { LuCheck } from "react-icons/lu";

const ResponseRubricSelectorCard: React.FC<ResponseRubricSelectorCardProps> = ({
  question,
  value,
  onChange,
  readOnly = false,
  className,
}) => {
  if (!question.rubric?.enabled || !question.rubric.levels.length) {
    return null;
  }
  const { levels, requireJustification } = question.rubric;
  const hasSelection = !!value?.selectedLevelId;
  const hasJustification = !!value?.justification?.trim();

  const handleLevelSelect = (
    levelId: string,
    levelLabel: string,
    minPoints: number,
    maxPoints: number,
  ) => {
    if (value?.selectedLevelId === levelId) {
      onChange(null);
    } else {
      onChange({
        selectedLevelId: levelId,
        levelLabel,
        points: (minPoints + maxPoints) / 2,
        justification: value?.justification || "",
      });
    }
  };

  const handleJustificationChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    if (!value) return;
    onChange({
      ...value,
      justification: e.target.value,
    });
  };

  if (readOnly) {
    const selectedLevel = levels.find((l) => l.id === value?.selectedLevelId);
    return (
      <div
        className={clsx(
          styles.rubricCard,
          styles.readOnly,
          "theme-secondary-card-bg",
          className,
        )}
      >
        {/* Header */}
        <div className={styles.header}>
          <div className={clsx(styles.headerTitle, "theme-text-primary")}>
            <TbClipboardCheck size={20} color="currentColor" />
            <h4 className={styles.title}>Avaliação por Rubrica</h4>
          </div>
        </div>

        <BaseDivider className="theme-text-subtle" margin="16px 0" />

        {/* Nível selecionado */}
        {selectedLevel ? (
          <div
            className={clsx(
              styles.readOnlyLevelResult,
              "theme-primary-card-bg",
            )}
          >
            <div className={styles.readOnlyLevelHeader}>
              <div
                className={clsx(
                  styles.readOnlyLevelCheckmark,
                  "theme-badge-soft",
                )}
              >
                <LuCheck size={14} color="currentColor" />
              </div>
              <div className={styles.readOnlyLevelInfo}>
                <span
                  className={clsx(
                    styles.readOnlyLevelLabel,
                    "theme-text-primary",
                  )}
                >
                  {selectedLevel.label}
                </span>
                {selectedLevel.description && (
                  <span
                    className={clsx(
                      styles.readOnlyLevelDescription,
                      "theme-text-secondary",
                    )}
                  >
                    {selectedLevel.description}
                  </span>
                )}
              </div>
              <div className={clsx(styles.readOnlyPointsBadge, "theme-badge")}>
                <span>{value!.points.toFixed(1)}</span>
                <span className={styles.readOnlyPointsUnit}>pts</span>
              </div>
            </div>
          </div>
        ) : (
          <div className={clsx(styles.readOnlyEmpty, "theme-badge-soft")}>
            <TbMinus size={16} color="currentColor" />
            <span>Nenhum nível selecionado</span>
          </div>
        )}

        {/* Justificativa */}
        <BaseDivider className="theme-text-subtle" margin="16px 0" />

        <div className={styles.readOnlyJustification}>
          <div
            className={clsx(
              styles.readOnlyJustificationLabel,
              "theme-text-secondary",
            )}
          >
            <TbMessage size={15} color="currentColor" />
            <span>Justificativa</span>
          </div>
          {hasJustification ? (
            <p
              className={clsx(
                styles.readOnlyJustificationText,
                "theme-text-primary",
              )}
            >
              {value!.justification}
            </p>
          ) : (
            <p
              className={clsx(
                styles.readOnlyJustificationEmpty,
                "theme-text-subtle",
              )}
            >
              Sem justificativa
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={clsx(styles.rubricCard, "theme-secondary-card-bg", className)}
    >
      {/* Header */}
      <div className={styles.header}>
        <div className={clsx(styles.headerTitle, "theme-text-primary")}>
          <TbClipboardCheck size={20} color="currentColor" />
          <h4 className={styles.title}>Avaliação por Rubrica</h4>
        </div>
        {requireJustification && (
          <div className={clsx(styles.requiredBadge, "theme-badge-outline")}>
            <TbAlertCircle size={14} color="currentColor" />
            <span>Justificativa obrigatória</span>
          </div>
        )}
      </div>

      <BaseDivider className="theme-text-subtle" margin="16px 0" />

      {/* Níveis */}
      <div className={styles.levelsContainer}>
        {levels
          .sort((a, b) => a.order - b.order)
          .map((level) => {
            const isSelected = value?.selectedLevelId === level.id;
            const pointsRange = `${level.minPoints} - ${level.maxPoints} pts`;
            return (
              <SelectableCard
                key={level.id}
                selected={isSelected}
                onSelect={() =>
                  handleLevelSelect(
                    level.id,
                    level.label,
                    level.minPoints,
                    level.maxPoints,
                  )
                }
                title={level.label}
                description={level.description}
                badge={pointsRange}
                disabled={false}
                selectedClassName="theme-selectable-card selected"
                selectedCheckboxClassName="theme-selectable-checkbox"
              />
            );
          })}
      </div>

      <BaseDivider className="theme-text-subtle" margin="16px 0" />

      {/* Justificativa */}
      {(requireJustification || hasSelection) && (
        <div className={styles.justificationSection}>
          <CustomTextAreaField
            id={`justification-${question.id}`}
            label="Justifique sua avaliação"
            required={requireJustification}
            value={value?.justification ?? ""}
            onChange={handleJustificationChange}
            placeholder="Explique brevemente sua avaliação..."
            disabled={!hasSelection}
            rows={3}
            maxLength={500}
            maxHeight={200}
            showCharCount
            labelClassName="theme-text-heading"
            textareaClassName="theme-input-border theme-input-focus"
            charCountClassName="theme-text-muted"
          />
        </div>
      )}

      {/* Mensagem de ajuda */}
      {!hasSelection && (
        <div className={clsx(styles.helpMessage, "theme-badge-soft")}>
          <TbInfoCircle size={18} color="currentColor" />
          <span>Selecione um nível de avaliação para prosseguir</span>
        </div>
      )}
    </div>
  );
};

export default ResponseRubricSelectorCard;
