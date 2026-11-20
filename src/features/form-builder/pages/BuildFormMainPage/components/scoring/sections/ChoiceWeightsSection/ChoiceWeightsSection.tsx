import React from "react";
import clsx from "clsx";
import styles from "./ChoiceWeightsSection.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { ChoiceWeightsSectionProps } from "./types";
import { TbCheck, TbCheckbox, TbEdit, TbPlus } from "react-icons/tb";

const ChoiceWeightsSection: React.FC<ChoiceWeightsSectionProps> = ({
  questionType,
  options,
  maxPoints,
  onOpenEditor,
  className,
}) => {
  const hasWeightsConfigured = options.some((opt) => opt.weight?.enabled);
  const configuredCount = options.filter((opt) => opt.weight?.enabled).length;
  // Caixas de seleção somam as opções marcadas; nas de escolha única a nota é a
  // da opção escolhida, então o que importa é a mais alta.
  const isCheckboxes = questionType === "checkboxes";
  const points = options.map((opt) => opt.weight?.points || 0);
  const configuredPoints = isCheckboxes
    ? points.reduce((sum, p) => sum + p, 0)
    : Math.max(0, ...points);

  return (
    <div className={clsx(styles.choiceWeightsSection, className)}>
      <div className={styles.sectionHeader}>
        <div className={styles.headerInfo}>
          <TbCheckbox size={16} color="#6b7280" />
          <span className={styles.sectionLabel}>Pesos das opções</span>
          {hasWeightsConfigured && (
            <span className={clsx(styles.badge, "theme-badge")}>
              {configuredCount}/{options.length} configuradas
            </span>
          )}
        </div>
        <IconToggleButton
          icon={hasWeightsConfigured ? TbEdit : TbPlus}
          iconSize={16}
          ariaLabel={
            hasWeightsConfigured
              ? "Editar pesos das opções"
              : "Adicionar pesos nas opções"
          }
          onClick={onOpenEditor}
          variant="filled"
          scheme="neutral"
          size="sm"
          className="theme-secondary-btn"
        />
      </div>

      {/* Preview rápido das primeiras 3 opções */}
      {hasWeightsConfigured && (
        <div className={styles.weightsPreview}>
          <div className={styles.previewList}>
            {options.slice(0, 3).map((opt) => (
              <div key={opt.id} className={styles.optionWeightTag}>
                <span className={styles.optionLabel}>{opt.label}</span>
                <span className={clsx(styles.optionPoints, "theme-primary-color")}>
                  {opt.weight?.points?.toFixed(1) || 0} pts
                </span>
                {opt.weight?.isCorrect && <TbCheck size={12} color="#10b981" />}
              </div>
            ))}
          </div>
          {options.length > 3 && (
            <span className={styles.moreIndicator}>
              +{options.length - 3} opções
            </span>
          )}
          <div className={styles.totalPoints}>
            <span className={styles.totalLabel}>
              {isCheckboxes ? "Total configurado:" : "Nota máxima possível:"}
            </span>
            <span className={styles.totalValue}>
              {configuredPoints.toFixed(2)} / {maxPoints.toFixed(2)} pts
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChoiceWeightsSection;
