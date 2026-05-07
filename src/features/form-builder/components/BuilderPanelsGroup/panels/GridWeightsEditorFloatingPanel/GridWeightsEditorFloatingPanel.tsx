import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useState, useCallback, useEffect } from "react";
import styles from "./GridWeightsEditorFloatingPanel.module.scss";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { isFormQuestion } from "@/shared/types/features/form/form-content.types";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { GridWeightsEditorFloatingPanelProps } from "./types";
import clsx from "clsx";
import { omitObject } from "@/shared/utils/object/omit";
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
  const maxPoints =
    question && isFormQuestion(question) ? question.weight?.maxPoints || 0 : 0;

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
    // Primeiro, limpa todos os pesos
    clearAllGridWeights(sectionId, questionId);

    // Depois, seta apenas os que têm valor válido
    Object.entries(localWeights).forEach(([cellKey, value]) => {
      const points = parseFloat(value);
      if (!isNaN(points) && points > 0) {
        const [rowId, colId] = cellKey.split("-");
        setGridCellWeight(sectionId, questionId, rowId, colId, points);
      }
    });
    onClose();
  }, [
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
            value: `${maxPoints.toFixed(2)} pontos`,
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
