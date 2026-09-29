import Button from "@/shared/components/controls/toggle/button/Button";
// SectionWeightFooter.tsx
import React, { useMemo } from "react";
import clsx from "clsx";
import styles from "./SectionWeightFooter.module.scss";
import { SectionWeightFooterProps } from "./types";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { getThemeGradient } from "@/features/form-builder/constants/form.theme.map.gradient";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import CustomCollapsibleSection from "@/shared/components/composition/collapsible/CustomCollapsibleSection";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { TbEqual, TbPercentage, TbWeight } from "react-icons/tb";

const SectionWeightFooter: React.FC<SectionWeightFooterProps> = ({
  sectionId,
  themeColor = "blue",
  className,
}) => {
  // Contexts
  const {
    isEnabled: scoringEnabled,
    config,
    setSectionWeight,
    enableSectionWeight,
    disableSectionWeight,
    distributeSectionQuestionWeightsEqually,
  } = useBuilderScoring();
  const sections = useFormBuilderStore((state) => state.sections.sections);

  // Dados da seção
  const currentSection = sections?.find((s) => s.id === sectionId);
  const sectionWeight = currentSection?.weight;
  const isWeightEnabled = sectionWeight?.enabled ?? false;
  const currentPercentage = sectionWeight?.percentage ?? 0;
  const maxPoints = sectionWeight?.maxPoints ?? 0;

  // Gradiente do tema
  const gradient = getThemeGradient(themeColor);

  // Conta questões com peso habilitado
  const questionsWithWeight = useMemo(() => {
    if (!currentSection) return 0;
    return currentSection.content.filter(
      (item) => item.type === "question" && item.weight?.enabled,
    ).length;
  }, [currentSection]);

  // Handlers
  const handleToggleWeight = (checked: boolean) => {
    if (checked) {
      enableSectionWeight(sectionId);
    } else {
      disableSectionWeight(sectionId);
    }
  };
  const handlePercentageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    const clampedValue = Math.max(0, Math.min(100, value));
    setSectionWeight(sectionId, clampedValue);
  };
  const handleDistributeQuestions = () => {
    distributeSectionQuestionWeightsEqually(sectionId);
  };
  if (!scoringEnabled) return null;

  // Conteúdo do título (lado esquerdo)
  const titleContent = (
    <div className={styles.toggleGroup}>
      <TbWeight size={18} color="#6b7280" />
      <span className={styles.label}>Peso da seção</span>
      <MuiSwitchButton
        checked={isWeightEnabled}
        onChange={(e) => handleToggleWeight(e.target.checked)}
        activeGradient={gradient}
        size="small"
      />
    </div>
  );

  // Conteúdo extra (lado direito, antes do botão de expandir)
  const extraContent = isWeightEnabled ? (
    <div className={styles.stats}>
      <span className={styles.statBadge}>
        <TbPercentage size={12} color="currentColor" />
        {currentPercentage.toFixed(1)}%
      </span>
      <span className={styles.statBadge}>{formatPoints(maxPoints)} pts</span>
    </div>
  ) : null;

  // Conteúdo colapsável
  const collapsibleContent = (
    <div className={styles.expandedControls}>
      {/* Input de percentual */}
      <div className={styles.percentageControl}>
        <label className={styles.inputLabel}>Percentual do formulário</label>
        <FormInputField
          id={`section-weight-${sectionId}`}
          type="number"
          value={currentPercentage}
          onChange={handlePercentageChange}
          min={0}
          max={100}
          step={0.1}
          variant="default"
          theme="form"
          maxWidth="180px"
          wrapperClassName="theme-input-focus"
        />
      </div>

      {/* Preview de pontos */}
      <div className={styles.pointsPreview}>
        <div className={styles.previewItem}>
          <span className={styles.previewLabel}>Pontos máximos:</span>
          <span className={styles.previewValue}>
            {formatPoints(maxPoints)} / {formatPoints(config.maxScore ?? 0)}
          </span>
        </div>
        <div className={styles.previewItem}>
          <span className={styles.previewLabel}>Questões com peso:</span>
          <span className={styles.previewValue}>{questionsWithWeight}</span>
        </div>
      </div>

      {/* Botão de distribuição automática */}
      {questionsWithWeight > 0 && (
        <div className={styles.actionsGroup}>
          <Button
            scheme="neutral"
            variant="ghost"
            leftIcon={TbEqual}
            onClick={handleDistributeQuestions}
            size="sm"
            className={clsx(styles.customButton, "theme-primary-btn")}
          >
            Distribuir pesos das questões igualmente
          </Button>
        </div>
      )}

      {/* Mensagem informativa */}
      <InfoMessage
        description={`Ajuste o peso percentual que esta seção representa no formulário. Os pontos são calculados automaticamente com base na nota máxima (${formatPoints(config.maxScore ?? 0)}).`}
        variant="default"
        compact={true}
        hasIcon={true}
        className="theme-info-message"
      />
    </div>
  );
  return (
    <CustomCollapsibleSection
      titleContent={titleContent}
      extraContent={extraContent}
      collapsibleContent={collapsibleContent}
      defaultExpanded={false}
      className={clsx(
        styles.sectionWeightFooter,
        className,
        themeColor && `theme-${themeColor}`,
      )}
      headerClassName={styles.sectionWeightHeader}
    />
  );
};

export default SectionWeightFooter;
