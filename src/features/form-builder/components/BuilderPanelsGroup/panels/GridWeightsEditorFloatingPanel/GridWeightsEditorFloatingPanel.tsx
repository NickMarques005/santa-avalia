import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useState, useCallback, useEffect, useMemo } from "react";
import styles from "./GridWeightsEditorFloatingPanel.module.scss";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { GridWeightsEditorFloatingPanelProps } from "./types";
import clsx from "clsx";
import { omitObject } from "@/shared/utils/object/omit";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { TbTrash, TbTable } from "react-icons/tb";

const GridWeightsEditorFloatingPanel: React.FC<
  GridWeightsEditorFloatingPanelProps
> = ({ isOpen, sectionId, questionId, onClose, themeColor }) => {
  const sections = useFormBuilderStore((state) => state.sections.sections);
  const setGridCellWeight = useFormBuilderStore(
    (state) => state.setGridCellWeight,
  );
  const clearAllGridWeights = useFormBuilderStore(
    (state) => state.clearAllGridWeights,
  );
  const section = sections.find((s) => s.id === sectionId);
  const question = section?.content.find((c) => c.id === questionId);

  // Estado local com strings para permitir edição livre
  const [localWeights, setLocalWeights] = useState<Record<string, string>>({});

  // Inicializa weights quando o panel abre
  useEffect(() => {
    if (isOpen && question && isFormQuestion(question)) {
      const weights = question.gridWeights?.weights || {};
      // Converte números para strings, mantém células vazias como ""
      const weightsAsStrings: Record<string, string> = {};
      Object.keys(weights).forEach((key) => {
        weightsAsStrings[key] = weights[key].toString();
      });
      setLocalWeights(weightsAsStrings);
    }
  }, [isOpen, question]);

  const grid = question && isFormQuestion(question) ? question.grid : undefined;
  const questionType =
    question && isFormQuestion(question) ? question.questionType : null;
  const maxPoints =
    question && isFormQuestion(question) ? question.weight?.maxPoints || 0 : 0;

  const isCheckboxGrid = questionType === "checkbox_grid";
  const isMultipleChoiceGrid = questionType === "multiple_choice_grid";

  const anyConfigured = useMemo(
    () => Object.values(localWeights).some((value) => value !== ""),
    [localWeights],
  );

  // checkbox_grid: soma de TODAS as células precisa bater com a nota da
  // questão (cada célula selecionável soma). multiple_choice_grid: cada
  // linha funciona como uma mini múltipla-escolha (uma coluna escolhida por
  // linha), então é a soma dos MÁXIMOS de cada linha que precisa bater.
  const totalPoints = useMemo(() => {
    if (!grid) return 0;

    const cellValue = (rowId: string, colId: string) => {
      const raw = localWeights[`${rowId}-${colId}`];
      const parsed = raw !== undefined ? parseFloat(raw) : NaN;
      return isNaN(parsed) ? 0 : Math.max(0, parsed);
    };

    if (isMultipleChoiceGrid) {
      return grid.rows.reduce((sum, row) => {
        const rowMax = Math.max(0, ...grid.cols.map((col) => cellValue(row, col)));
        return sum + rowMax;
      }, 0);
    }

    return grid.rows.reduce((sum, row) => {
      return (
        sum + grid.cols.reduce((rowSum, col) => rowSum + cellValue(row, col), 0)
      );
    }, 0);
  }, [grid, localWeights, isMultipleChoiceGrid]);

  const tolerance = 0.01;
  const sumMismatch =
    (isCheckboxGrid || isMultipleChoiceGrid) &&
    anyConfigured &&
    Math.abs(totalPoints - maxPoints) > tolerance;
  const exceedsMax = (isCheckboxGrid || isMultipleChoiceGrid) && totalPoints > maxPoints;
  const canSave = !sumMismatch;

  // Handler para mudança de valor (aceita string vazia)
  const handleCellChange = useCallback((cellKey: string, value: string) => {
    setLocalWeights((prev) => ({
      ...prev,
      [cellKey]: value,
    }));
  }, []);

  // Handler para blur do input (valida e normaliza)
  const handleCellBlur = useCallback(
    (cellKey: string) => {
      setLocalWeights((prev) => {
        const currentValue = prev[cellKey] || "";
        const numValue = parseFloat(currentValue);

        // Se vazio, remove a chave (célula sem peso)
        if (currentValue === "" || isNaN(numValue)) {
          return omitObject(prev, cellKey);
        }

        // Clamp entre 0 e maxPoints
        const clampedValue = Math.max(0, Math.min(maxPoints, numValue));
        const roundedValue = Math.round(clampedValue * 100) / 100;
        return {
          ...prev,
          [cellKey]: roundedValue.toString(),
        };
      });
    },
    [maxPoints],
  );

  const handleClearAll = useCallback(() => {
    setLocalWeights({});
  }, []);

  const handleSave = useCallback(() => {
    if (!canSave) return;

    // Primeiro, limpa todos os pesos
    clearAllGridWeights(sectionId, questionId);

    // Depois, seta apenas os que têm valor (0 é um valor configurado válido;
    // só a célula vazia significa "sem peso definido")
    // Percorre linhas/colunas em vez de dar split na chave: rótulo com "-" quebraria o split.
    grid?.rows.forEach((row) =>
      grid.cols.forEach((col) => {
        const points = parseFloat(localWeights[`${row}-${col}`] ?? "");
        if (!isNaN(points) && points >= 0) {
          setGridCellWeight(sectionId, questionId, row, col, points);
        }
      }),
    );
    onClose();
  }, [
    canSave,
    grid,
    localWeights,
    sectionId,
    questionId,
    setGridCellWeight,
    clearAllGridWeights,
    onClose,
  ]);

  if (!question || !isFormQuestion(question) || !grid) return null;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      className={styles.panel}
      contentClassName={clsx(
        styles.panelContent,
        themeColor && `theme-${themeColor}`,
      )}
    >
      <div className={styles.container}>
        <FloatingPanelHeader
          title="Configurar Pesos da Grade"
          subtitle="Defina a pontuação de cada célula da grade"
          onClose={onClose}
          metaInfo={{
            icon: TbTable,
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
                isMultipleChoiceGrid
                  ? `A soma dos valores máximos de cada linha (${formatPoints(totalPoints)}) ${exceedsMax ? "ultrapassa" : "é menor que"} a nota da questão (${formatPoints(maxPoints)}). Cada linha soma seu maior valor à nota final — ajuste as células para que essa soma seja exatamente ${formatPoints(maxPoints)}.`
                  : `A soma de todas as células (${formatPoints(totalPoints)}) ${exceedsMax ? "ultrapassa" : "é menor que"} a nota da questão (${formatPoints(maxPoints)}). Ajuste os valores para que a soma seja exatamente ${formatPoints(maxPoints)}.`
              }
              variant="error"
              hasIcon
            />
          )}

          {/* Grid Table */}
          <div className={styles.gridTableWrapper}>
            <table className={styles.gridTable}>
              <thead>
                <tr>
                  <th className={styles.emptyCell}></th>
                  {grid.cols.map((col) => (
                    <th key={col} className={styles.colHeader}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {grid.rows.map((row) => (
                  <tr key={row}>
                    <td className={styles.rowLabel}>{row}</td>
                    {grid.cols.map((col) => {
                      const cellKey = `${row}-${col}`;
                      return (
                        <td key={cellKey} className={styles.gridCell}>
                          <FormInputField
                            id={`grid-weight-${cellKey}`}
                            type="number"
                            value={localWeights[cellKey] || ""}
                            onChange={(e) =>
                              handleCellChange(cellKey, e.target.value)
                            }
                            onBlur={() => handleCellBlur(cellKey)}
                            placeholder="0"
                            min={0}
                            max={maxPoints}
                            step={0.1}
                            variant="default"
                            theme="form"
                            maxWidth="100px"
                            wrapperClassName="theme-input-focus"
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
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

export default GridWeightsEditorFloatingPanel;
