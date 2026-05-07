import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useState, useMemo, useCallback, useEffect } from "react";
import clsx from "clsx";
import styles from "./ChoiceWeightsEditorFloatingPanel.module.scss";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { isFormQuestion } from "@/shared/types/features/form/form-content.types";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import CustomCheckboxField from "@/shared/components/controls/input/CustomCheckboxField";
import { ChoiceWeightsEditorFloatingPanelProps } from "./types";
import { ChoiceOptionItem } from "@/shared/types/features/form/form-question-config.types";
import { omitObject } from "@/shared/utils/object/omit";
import { TbEqual, TbTrash, TbCheckbox } from "react-icons/tb";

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
  const section = sections.find((s) => s.id === sectionId);
  const question = section?.content.find((c) => c.id === questionId);

  // Estado local com strings para permitir edição livre
  const [localOptions, setLocalOptions] = useState<LocalChoiceOption[]>([]);

  // Inicializa options quando o panel abre
  useEffect(() => {
    if (isOpen && question && isFormQuestion(question)) {
      setLocalOptions(
        (question.options || []).map((opt) => ({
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
  const exceedsMax = isCheckboxes && totalPoints > maxPoints;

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
    // Primeiro, limpa todos os pesos
    clearAllOptionWeights(sectionId, questionId);

    // Depois, seta apenas os que têm valor
    localOptions.forEach((opt) => {
      const points = parseFloat(opt.pointsInput);
      if (!isNaN(points) && points > 0) {
        setOptionWeight(
          sectionId,
          questionId,
          opt.id,
          points,
          opt.weight?.isCorrect,
        );
      }
    });
    onClose();
  }, [
    localOptions,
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
            value: `${maxPoints.toFixed(2)} pontos`,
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

          {/* Warning se ultrapassar */}
          {exceedsMax && (
            <InfoMessage
              description={`Atenção: soma dos pontos (${totalPoints.toFixed(2)}) ultrapassa o máximo (${maxPoints.toFixed(2)})`}
              variant="warning"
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
                      gap="8px"
                      size={18}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Total configurado:</span>
            <span
              className={clsx(
                styles.totalValue,
                exceedsMax && styles.totalExceeds,
              )}
            >
              {totalPoints.toFixed(2)} / {maxPoints.toFixed(2)} pts
            </span>
          </div>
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
