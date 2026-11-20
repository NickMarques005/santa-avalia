import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useState, useMemo, useCallback, useEffect } from "react";
import clsx from "clsx";
import styles from "./ChoiceWeightsEditorFloatingPanel.module.scss";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import {
  FormQuestion,
  isFormQuestion,
} from "@/features/form/types/form-content.types";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import CustomCheckboxField from "@/shared/components/controls/input/CustomCheckboxField";
import { ChoiceWeightsEditorFloatingPanelProps } from "./types";
import { ChoiceOptionItem } from "@/features/form/types/form-question-config.types";
import { omitObject } from "@/shared/utils/object/omit";
import { OTHER_OPTION_ID } from "@/shared/lib/validation/question-answer-validation";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { TbEqual, TbTrash, TbCheckbox } from "react-icons/tb";
import { FORM_THEME_COLORS } from "@/features/form-builder/constants/form.theme.map.colors";

interface LocalChoiceOption extends ChoiceOptionItem {
  pointsInput: string;
}

const ChoiceWeightsEditorFloatingPanel: React.FC<
  ChoiceWeightsEditorFloatingPanelProps
> = ({ isOpen, sectionId, questionId, onClose, themeColor }) => {
  const sections = useFormBuilderStore((state) => state.sections.sections);
  const setOptionWeight = useFormBuilderStore((state) => state.setOptionWeight);
  const clearAllOptionWeights = useFormBuilderStore(
    (state) => state.clearAllOptionWeights,
  );
  const updateQuestion = useFormBuilderStore((state) => state.updateQuestion);
  const section = sections.find((s) => s.id === sectionId);
  const question = section?.content.find((c) => c.id === questionId);

  // Estado local com strings para permitir edição livre
  const [localOptions, setLocalOptions] = useState<LocalChoiceOption[]>([]);

  // Inicializa options quando o panel abre
  useEffect(() => {
    if (isOpen && question && isFormQuestion(question)) {
      // "Outro" entra na lista como mais uma opção (id reservado): mesmos
      // campos, mesma soma, e o salvar grava o peso dele em optionsConfig.
      const options: ChoiceOptionItem[] = [...(question.options || [])];
      if (question.optionsConfig?.allowOther) {
        options.push({
          id: OTHER_OPTION_ID,
          label: question.optionsConfig.otherLabel || "Outro",
          weight: question.optionsConfig.otherWeight,
        });
      }
      setLocalOptions(
        options.map((opt) => ({
          ...opt,
          pointsInput: opt.weight?.points?.toString() || "",
        })),
      );
    }
  }, [isOpen, question]);
  const questionType =
    question && isFormQuestion(question) ? question.questionType : null;
  const maxPoints =
    question && isFormQuestion(question) ? question.weight?.maxPoints || 0 : 0;

  // Calcula total de pontos com validação
  const totalPoints = useMemo(() => {
    return localOptions.reduce((sum, opt) => {
      const points = parseFloat(opt.pointsInput);
      return sum + (isNaN(points) ? 0 : Math.max(0, points));
    }, 0);
  }, [localOptions]);
  const isCheckboxes = questionType === "checkboxes";
  // Multiple_choice/dropdown: apenas UMA opção é premiada por vez — o valor
  // de cada opção vale por si só, não soma com as outras. Um "total
  // configurado" ali não representa nada real, então a soma só faz sentido
  // (e só é validada) para checkboxes.
  const anyConfigured = localOptions.some((opt) => opt.pointsInput !== "");
  const tolerance = 0.01;
  const sumMismatch =
    isCheckboxes &&
    anyConfigured &&
    Math.abs(totalPoints - maxPoints) > tolerance;
  const exceedsMax = isCheckboxes && totalPoints > maxPoints;
  const canSave = !sumMismatch;

  // Handler para mudança de pontos (aceita string vazia)
  const handlePointsChange = useCallback((optionId: string, value: string) => {
    setLocalOptions((prev) =>
      prev.map((opt) =>
        opt.id === optionId
          ? {
              ...opt,
              pointsInput: value,
            }
          : opt,
      ),
    );
  }, []);

  // Handler para blur do input (valida e normaliza)
  const handlePointsBlur = useCallback(
    (optionId: string) => {
      setLocalOptions((prev) =>
        prev.map((opt) => {
          if (opt.id !== optionId) return opt;
          const numValue = parseFloat(opt.pointsInput);

          // Se vazio ou inválido, volta para 0
          if (opt.pointsInput === "" || isNaN(numValue)) {
            return {
              ...opt,
              pointsInput: "0",
            };
          }

          // Clamp entre 0 e maxPoints
          const clampedValue = Math.max(0, Math.min(maxPoints, numValue));
          const roundedValue = Math.round(clampedValue * 100) / 100;
          return {
            ...opt,
            pointsInput: roundedValue.toString(),
          };
        }),
      );
    },
    [maxPoints],
  );

  // Handler para checkbox de resposta correta
  const handleCorrectChange = useCallback(
    (optionId: string, isCorrect: boolean) => {
      setLocalOptions((prev) =>
        prev.map((opt) =>
          opt.id === optionId
            ? {
                ...opt,
                weight: {
                  ...opt.weight,
                  enabled: true,
                  points: parseFloat(opt.pointsInput) || 0,
                  isCorrect,
                },
              }
            : opt,
        ),
      );
    },
    [],
  );
  const handleDistributeEqually = useCallback(() => {
    if (localOptions.length === 0) return;
    const pointsPerOption = maxPoints / localOptions.length;
    const roundedPoints = Math.round(pointsPerOption * 100) / 100;
    setLocalOptions((prev) =>
      prev.map((opt) => ({
        ...opt,
        pointsInput: roundedPoints.toString(),
        weight: {
          enabled: true,
          points: roundedPoints,
          ...(opt.weight?.isCorrect !== undefined && {
            isCorrect: opt.weight.isCorrect,
          }),
        },
      })),
    );
  }, [localOptions.length, maxPoints]);
  const handleClearAll = useCallback(() => {
    setLocalOptions((prev) =>
      prev.map((opt) => {
        const updatedOption = omitObject(opt, "weight");
        return {
          ...updatedOption,
          pointsInput: "",
        };
      }),
    );
  }, []);

  const handleSave = useCallback(() => {
    if (!canSave) return;

    // Primeiro, limpa todos os pesos
    clearAllOptionWeights(sectionId, questionId);

    // Depois, seta apenas os que têm valor (0 é um valor configurado válido;
    // só o input vazio significa "sem peso definido")
    localOptions.forEach((opt) => {
      const points = parseFloat(opt.pointsInput);
      if (isNaN(points) || points < 0) return;
      if (opt.id === OTHER_OPTION_ID) {
        updateQuestion(sectionId, questionId, {
          optionsConfig: {
            ...(question as FormQuestion).optionsConfig,
            otherWeight: {
              enabled: true,
              points,
              ...(opt.weight?.isCorrect !== undefined && {
                isCorrect: opt.weight.isCorrect,
              }),
            },
          },
        });
        return;
      }
      setOptionWeight(
        sectionId,
        questionId,
        opt.id,
        points,
        opt.weight?.isCorrect,
      );
    });
    onClose();
  }, [
    canSave,
    localOptions,
    question,
    updateQuestion,
    sectionId,
    questionId,
    setOptionWeight,
    clearAllOptionWeights,
    onClose,
  ]);

  if (!question || !isFormQuestion(question)) return null;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      className={styles.panel}
      contentClassName={clsx(
        styles.panelContent,
        themeColor && `theme-${themeColor}`,
      )}
    >
      <div className={styles.container}>
        <FloatingPanelHeader
          title="Configurar Pesos das Opções"
          subtitle="Defina a pontuação de cada opção da questão"
          onClose={onClose}
          metaInfo={{
            icon: TbCheckbox,
            label: question.question || "Questão sem título",
          }}
          badge={{
            label: "Pontuação máxima:",
            value: `${formatPoints(maxPoints)} pontos`,
          }}
        />

        <FloatingPanelContent>
          {/* Toolbar */}
          <div className={styles.toolbar}>
            <Button
              scheme="neutral"
              variant="ghost"
              leftIcon={TbEqual}
              onClick={handleDistributeEqually}
              size="sm"
              className="theme-secondary-btn"
            >
              Distribuir Igualmente
            </Button>
            <Button
              scheme="neutral"
              variant="ghost"
              leftIcon={TbTrash}
              onClick={handleClearAll}
              size="sm"
              className="theme-secondary-btn"
            >
              Limpar Todos
            </Button>
          </div>

          {/* Erro se a soma não bater com a nota da questão */}
          {sumMismatch && (
            <InfoMessage dismissible={false}
              description={
                exceedsMax
                  ? `A soma dos pontos (${formatPoints(totalPoints)}) ultrapassa a nota da questão (${formatPoints(maxPoints)}). Ajuste os valores para que a soma de todas as opções seja exatamente ${formatPoints(maxPoints)}.`
                  : `A soma dos pontos (${formatPoints(totalPoints)}) é menor que a nota da questão (${formatPoints(maxPoints)}). Ajuste os valores para que a soma de todas as opções seja exatamente ${formatPoints(maxPoints)}.`
              }
              variant="error"
              hasIcon
            />
          )}

          {/* Lista de opções */}
          <div className={styles.optionsList}>
            {localOptions.map((option) => (
              <div key={option.id} className={styles.optionRow}>
                <div className={styles.optionHeader}>
                  <span className={styles.optionLabel}>{option.label}</span>
                </div>
                <div className={styles.optionControls}>
                  <FormInputField
                    id={`option-weight-${option.id}`}
                    type="number"
                    value={option.pointsInput}
                    onChange={(e) =>
                      handlePointsChange(option.id, e.target.value)
                    }
                    onBlur={() => handlePointsBlur(option.id)}
                    min={0}
                    max={maxPoints}
                    step={0.1}
                    variant="default"
                    theme="form"
                    maxWidth="120px"
                    placeholder="0.0"
                    wrapperClassName="theme-input-focus"
                  />
                  {questionType === "multiple_choice" && (
                    <CustomCheckboxField
                      checked={option.weight?.isCorrect || false}
                      onChange={(checked) =>
                        handleCorrectChange(option.id, checked)
                      }
                      label="Correta"
                      labelFontSize="13px"
                      labelFontWeight={500}
                      labelColor="#374151"
                      checkboxPosition="left"
                      color={themeColor && FORM_THEME_COLORS[themeColor]}
                      gap="8px"
                      size={18}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Total: só faz sentido para checkboxes (soma das opções selecionáveis) */}
          {isCheckboxes ? (
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Total configurado:</span>
              <span
                className={clsx(
                  styles.totalValue,
                  sumMismatch && styles.totalExceeds,
                )}
              >
                {formatPoints(totalPoints)} / {formatPoints(maxPoints)} pts
              </span>
            </div>
          ) : (
            <InfoMessage
              description="Nesta questão apenas uma opção é escolhida por vez: o valor de cada opção é a nota atribuída diretamente (não soma com as outras). O valor máximo de uma opção é a própria nota da questão."
              variant="default"
              compact
              hasIcon
            />
          )}
        </FloatingPanelContent>

        <FloatingPanelFooter alignment="between">
          <Button
            scheme="neutral"
            variant="ghost"
            onClick={onClose}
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
            disabled={!canSave}
            size="md"
            radius="pill"
            className="theme-primary-btn"
          >
            Salvar
          </Button>
        </FloatingPanelFooter>
      </div>
    </BaseFloatingPanel>
  );
};

export default ChoiceWeightsEditorFloatingPanel;
