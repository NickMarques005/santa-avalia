// QuestionWeightFooter.tsx
import React, { useMemo } from "react";
import clsx from "clsx";
import styles from "./QuestionWeightFooter.module.scss";
import { QuestionWeightFooterProps } from "./types";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { getThemeGradient } from "@/features/form-builder/constants/form.theme.map.gradient";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import CustomCollapsibleSection from "@/shared/components/composition/collapsible/CustomCollapsibleSection";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import {
  canQuestionHaveRubric,
  canQuestionHaveWeight,
  getScoringTypeLabel,
  QUESTION_SCORING_TYPE_MAP,
} from "@/shared/lib/scoring/compability";
import {
  questionHasChoiceWeights,
  questionHasGridWeights,
  questionHasScaleScoring,
} from "@/features/form/types/form-question-config.types";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import ChoiceWeightsSection from "../sections/ChoiceWeightsSection";
import { withOtherAsOption } from "@/shared/lib/scoring/rescale";
import RubricSection from "../sections/RubricSection";
import GridWeightsSection from "../sections/GridWeightsSection";
import ScaleScoringInfo from "../sections/ScaleScoringInfo";
import ScoringPercentageControl from "../sections/ScoringPercentageControl";
import ScoringPointsPreview from "../sections/ScoringPointsPreview";
import { isAutoQuestionWithoutPoints } from "@/shared/lib/scoring/validation";
import {
  TbAlertTriangle,
  TbPercentage,
  TbRobotFace,
  TbUser,
  TbWeight,
} from "react-icons/tb";

const QuestionWeightFooter: React.FC<QuestionWeightFooterProps> = ({
  sectionId,
  questionId,
  questionType,
  themeColor = "blue",
  className,
}) => {
  // Contexts
  const {
    isEnabled: scoringEnabled,
    setQuestionWeight,
    enableQuestionWeight,
    disableQuestionWeight,
    openRubricEditor,
    openChoiceWeightsEditor,
    openGridWeightsEditor,
  } = useBuilderScoring();

  const sections = useFormBuilderStore((state) => state.sections.sections);

  // Validações de compatibilidade
  const canHaveWeight = canQuestionHaveWeight(questionType);
  const canHaveRubric = canQuestionHaveRubric(questionType);
  const scoringType = QUESTION_SCORING_TYPE_MAP[questionType];

  // Dados da seção e questão
  const currentSection = sections?.find((s) => s.id === sectionId);
  const sectionWeight = currentSection?.weight;
  const sectionEnabled = sectionWeight?.enabled ?? false;

  const question = currentSection?.content.find((c) => c.id === questionId);
  const questionWeight =
    question?.type === "question" ? question.weight : undefined;
  const questionRubric =
    question?.type === "question" ? question.rubric : undefined;

  const isWeightEnabled = questionWeight?.enabled ?? false;
  const currentPercentage = questionWeight?.percentage ?? 0;

  const maxPoints = questionWeight?.maxPoints ?? 0;
  const hasRubric = questionRubric?.enabled ?? false;
  const missingPoints =
    question !== undefined && isFormQuestion(question) && isAutoQuestionWithoutPoints(question);

  const rubricLevels = useMemo(() => {
    if (!hasRubric) return [];
    return questionRubric?.levels ?? [];
  }, [hasRubric, questionRubric]);

  // Gradiente do tema
  const gradient = getThemeGradient(themeColor);

  // Handlers
  const handleToggleWeight = (checked: boolean) => {
    if (checked) {
      enableQuestionWeight(sectionId, questionId);
    } else {
      disableQuestionWeight(sectionId, questionId);
    }
  };

  const handlePercentageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    const clampedValue = Math.max(0, Math.min(100, value));
    setQuestionWeight(sectionId, questionId, clampedValue);
  };

  const handleOpenRubricEditor = () => {
    openRubricEditor(sectionId, questionId);
  };

  const handleOpenChoiceWeightsEditor = () => {
    openChoiceWeightsEditor(sectionId, questionId);
  };

  const handleOpenGridWeightsEditor = () => {
    openGridWeightsEditor(sectionId, questionId);
  };

  // Não renderiza se scoring desabilitado globalmente
  if (!scoringEnabled) return null;

  // Não renderiza se questão não pode ter peso
  if (!canHaveWeight) return null;

  // Não renderiza se seção não tem peso habilitado
  if (!sectionEnabled) return null;

  // Conteúdo do título
  const titleContent = (
    <div className={styles.toggleGroup}>
      <TbWeight size={16} color="#6b7280" />
      <span className={styles.label}>Peso da questão</span>
      <MuiSwitchButton
        checked={isWeightEnabled}
        onChange={(e) => handleToggleWeight(e.target.checked)}
        activeGradient={gradient}
        size="small"
      />
    </div>
  );

  // Badge de tipo de scoring
  const scoringTypeBadge = (
    <div className={styles.scoringTypeBadge}>
      {scoringType === "auto" ? (
        <TbRobotFace color="currentColor" />
      ) : (
        <TbUser color="currentColor" />
      )}
      <span>{scoringType === "auto" ? "Auto" : "Manual"}</span>
    </div>
  );

  // Conteúdo extra
  const extraContent = isWeightEnabled ? (
    <div className={styles.stats}>
      {scoringTypeBadge}
      <span className={styles.statBadge}>
        <TbPercentage size={12} color="currentColor" />
        {currentPercentage.toFixed(1)}%
      </span>
      <span className={styles.statBadge}>{formatPoints(maxPoints)} pts</span>
      {missingPoints && (
        <span className={clsx(styles.statBadge, styles.missingPointsBadge)}>
          <TbAlertTriangle size={12} color="currentColor" />
          Sem pontos
        </span>
      )}
    </div>
  ) : null;

  // Conteúdo colapsável
  const collapsibleContent = (
    <div className={styles.expandedControls}>
      {/* Tipo de pontuação */}
      <div className={styles.scoringTypeInfo}>
        <div className={styles.scoringTypeHeader}>
          {scoringType === "auto" ? (
            <TbRobotFace color="currentColor" />
          ) : (
            <TbUser color="currentColor" />
          )}
          <span className={styles.scoringTypeTitle}>
            {getScoringTypeLabel(scoringType)}
          </span>
        </div>
        <p className={styles.scoringTypeDescription}>
          {scoringType === "auto"
            ? "A pontuação será calculada automaticamente com base na resposta."
            : "O avaliador atribuirá a pontuação manualmente usando rubricas."}
        </p>
      </div>

      {/* Scoring Manual - Rubricas */}
      {canHaveRubric && scoringType === "manual" && (
        <RubricSection
          sectionId={sectionId}
          questionId={questionId}
          hasRubric={hasRubric}
          rubricLevels={rubricLevels}
          onOpenEditor={handleOpenRubricEditor}
        />
      )}

      {missingPoints && (
        <InfoMessage dismissible={false}
          title="Nenhum ponto configurado"
          description={`Defina os pontos ${
            question && isFormQuestion(question) && questionHasGridWeights(question)
              ? "das células da grade"
              : "das opções"
          }: do jeito que está, qualquer resposta vale 0. O formulário não pode ser publicado assim.`}
          variant="warning"
          compact={true}
          hasIcon={true}
        />
      )}

      {/* Scoring Automático - Choice Weights */}
      {scoringType === "auto" &&
        question &&
        isFormQuestion(question) &&
        questionHasChoiceWeights(question) && (
          <ChoiceWeightsSection
            sectionId={sectionId}
            questionId={questionId}
            questionType={question.questionType}
            options={withOtherAsOption(question)}
            maxPoints={maxPoints}
            onOpenEditor={handleOpenChoiceWeightsEditor}
          />
        )}

      {/* Scoring Automático - Grid Weights*/}
      {scoringType === "auto" &&
        question &&
        isFormQuestion(question) &&
        questionHasGridWeights(question) && (
          <GridWeightsSection
            sectionId={sectionId}
            questionId={questionId}
            grid={question.grid!}
            gridWeights={question.gridWeights}
            onOpenEditor={handleOpenGridWeightsEditor}
          />
        )}

      {/* Scoring Automático - Scale Scoring*/}
      {scoringType === "auto" &&
        question &&
        isFormQuestion(question) &&
        questionHasScaleScoring(question) && (
          <ScaleScoringInfo questionType={question.questionType} />
        )}

      {/* Input de percentual */}
      <ScoringPercentageControl
        questionId={questionId}
        currentPercentage={currentPercentage}
        onPercentageChange={handlePercentageChange}
      />

      {/* Preview de pontos */}
      <ScoringPointsPreview
        maxPoints={maxPoints}
        sectionMaxPoints={sectionWeight?.maxPoints ?? 0}
        sectionTitle={currentSection?.title}
      />

      {/* Mensagem informativa */}
      <InfoMessage
        description="Ajuste o peso percentual que esta questão representa dentro da seção. Os pontos são calculados automaticamente."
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
        styles.questionWeightFooter,
        className,
        themeColor && `theme-${themeColor}`,
      )}
      headerClassName={styles.questionWeightHeader}
    />
  );
};

export default QuestionWeightFooter;
