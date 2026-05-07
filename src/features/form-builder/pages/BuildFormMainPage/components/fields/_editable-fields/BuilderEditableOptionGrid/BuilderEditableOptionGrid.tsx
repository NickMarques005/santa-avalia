import React, { useState, useEffect } from "react";
import clsx from "clsx";
import { nanoid } from "nanoid";
import DefaultRadioButton from "@/shared/components/controls/input/DefaultRadioButton";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import styles from "./BuilderEditableOptionGrid.module.scss";
import { BuilderEditableOptionGridProps, GridRowItem } from "./types";
import AddChoiceOptionButton from "../AddChoiceOptionButton";
import MiniPreviewContainer from "../MiniPreviewContainer";
import SortableContainer from "@/shared/components/utility/drag/SortableContainer";
import SortableChoiceOption from "../SortableChoiceOption";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import RandomizeOptionsFeature from "../../_features/RandomizeOptionsFeature";
import LimitOneResponseFeature from "../../_features/LimitOneResponseFeature";

const BuilderEditableOptionGrid: React.FC<BuilderEditableOptionGridProps> = ({
  questionId,
  grid,
  type = "radio",
  onGridChange,
  disabled = false,
  isSelected = false,
  className,
  themeColor = "blue",
}) => {
  const [editingRow, setEditingRow] = useState<string | null>(null);
  const [editingCol, setEditingCol] = useState<string | null>(null);

  // Hook para verificar features ativas
  const { hasFeature } = useFormContentFeature();
  const hasRandomize = questionId
    ? hasFeature(questionId, "randomizeOptions")
    : false;
  const hasLimitOne = questionId
    ? hasFeature(questionId, "limitOneResponsePerColumn")
    : false;

  // State local com ids estáveis para linhas/colunas.
  const [rowItems, setRowItems] = useState<GridRowItem[]>(() =>
    grid.rows.map((label) => ({ id: nanoid(), label })),
  );

  const [colItems, setColItems] = useState<GridRowItem[]>(() =>
    grid.cols.map((label) => ({ id: nanoid(), label })),
  );

  // Quando grid.rows mudar, reconciliamos mantendo ids sempre que possível (match por label).
  useEffect(() => {
    setRowItems((prev) => {
      return grid.rows.map((label) => {
        const existing = prev.find((p) => p.label === label);
        return existing ? { ...existing, label } : { id: nanoid(), label };
      });
    });
  }, [grid.rows]);

  useEffect(() => {
    setColItems((prev) => {
      return grid.cols.map((label) => {
        const existing = prev.find((p) => p.label === label);
        return existing ? { ...existing, label } : { id: nanoid(), label };
      });
    });
  }, [grid.cols]);

  // Adiciona linha: delega alteração ao pai (grid é a fonte da verdade)
  const handleAddRow = () => {
    onGridChange?.({
      ...grid,
      rows: [...grid.rows, `Linha ${grid.rows.length + 1}`],
    });
  };

  const handleRemoveRow = (itemId: string) => {
    if (grid.rows.length <= 1) return;
    const index = rowItems.findIndex((it) => it.id === itemId);
    if (index === -1) return;
    onGridChange?.({
      ...grid,
      rows: grid.rows.filter((_, i) => i !== index),
    });
  };

  const handleSaveEditRow = (itemId: string, newLabel: string) => {
    const index = rowItems.findIndex((it) => it.id === itemId);
    if (index === -1) return;
    onGridChange?.({
      ...grid,
      rows: grid.rows.map((row, i) => (i === index ? newLabel : row)),
    });
    setEditingRow(null);
  };

  const handleReorderRows = (newItems: GridRowItem[]) => {
    onGridChange?.({
      ...grid,
      rows: newItems.map((item) => item.label),
    });
  };

  const handleAddCol = () => {
    onGridChange?.({
      ...grid,
      cols: [...grid.cols, `Coluna ${grid.cols.length + 1}`],
    });
  };

  const handleRemoveCol = (itemId: string) => {
    if (grid.cols.length <= 1) return;
    const index = colItems.findIndex((it) => it.id === itemId);
    if (index === -1) return;
    onGridChange?.({
      ...grid,
      cols: grid.cols.filter((_, i) => i !== index),
    });
  };

  const handleSaveEditCol = (itemId: string, newLabel: string) => {
    const index = colItems.findIndex((it) => it.id === itemId);
    if (index === -1) return;
    onGridChange?.({
      ...grid,
      cols: grid.cols.map((col, i) => (i === index ? newLabel : col)),
    });
    setEditingCol(null);
  };

  const handleReorderCols = (newItems: GridRowItem[]) => {
    onGridChange?.({
      ...grid,
      cols: newItems.map((item) => item.label),
    });
  };

  // Renderiza controle baseado no tipo
  const renderControl = (rowIndex: number, colIndex: number) => {
    const uniqueId = `grid-${rowIndex}-${colIndex}`;

    if (type === "checkbox") {
      return (
        <DefaultCheckbox checked={false} disabled size={18} id={uniqueId} />
      );
    }

    return (
      <DefaultRadioButton
        checked={false}
        disabled
        size={18}
        id={uniqueId}
        name={`grid-row-${rowIndex}`}
      />
    );
  };

  const GridPreview = () => (
    <div className={styles.gridContainer}>
      <div className={styles.gridTable}>
        <div className={styles.gridRow}>
          <div className={clsx(styles.gridCell, styles.gridHeader)} />
          {grid.cols.map((col, index) => (
            <div
              key={index}
              className={clsx(styles.gridCell, styles.gridHeader)}
            >
              {col}
            </div>
          ))}
        </div>

        {grid.rows.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.gridRow}>
            <div className={clsx(styles.gridCell, styles.gridRowLabel)}>
              {row}
            </div>
            {grid.cols.map((_, colIndex) => (
              <div key={colIndex} className={styles.gridCell}>
                {renderControl(rowIndex, colIndex)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  if (disabled) {
    return (
      <div className={clsx(styles.gridPreview, className)}>
        <GridPreview />
      </div>
    );
  }

  // Modo builder (edição)
  return (
    <div className={styles.gridShell}>
      {isSelected && (hasRandomize || hasLimitOne) && (
        <div className={styles.featuresContainer}>
          {hasRandomize && <RandomizeOptionsFeature themeColor={themeColor} />}
          {hasLimitOne && <LimitOneResponseFeature themeColor={themeColor} />}
        </div>
      )}
      <div className={clsx(styles.gridBuilder, className)}>
        <div className={styles.editSection}>
          <div className={styles.sectionColumn}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTitle}>Linhas</span>
            </div>
            <div className={styles.itemsList}>
              <div className={styles.optionsContainerWrapper}>
                <SortableContainer
                  items={rowItems}
                  onReorder={handleReorderRows}
                  dragActivationDistance={8}
                  axis="y"
                >
                  {rowItems.map((item, index) => {
                    // Para grids, usamos o LABEL como optionId (não o id interno)
                    // Isso é consistente com o deslocameto da grid que é baseado em labels.
                    return (
                      <SortableChoiceOption
                        key={item.id}
                        sortableId={item.id}
                        id={item.label} // Usa label como ID da opção
                        label={item.label}
                        index={index + 1}
                        leadingType="number"
                        isEditing={editingRow === item.id}
                        onStartEdit={() => setEditingRow(item.id)}
                        onSaveEdit={(newLabel) =>
                          handleSaveEditRow(item.id, newLabel)
                        }
                        onCancelEdit={() => setEditingRow(null)}
                        onRemove={() => handleRemoveRow(item.id)}
                        showImageButton={false}
                        showRemoveButton={true}
                        removeDisabled={grid.rows.length <= 1}
                        themeColor={themeColor}
                        questionId={questionId}
                        optionType="grid-row"
                      />
                    );
                  })}
                </SortableContainer>
              </div>

              <AddChoiceOptionButton
                label="Adicionar linha"
                leadingType="icon"
                onClick={handleAddRow}
                themeColor={themeColor}
                hasDragging={true}
              />
            </div>
          </div>

          <div className={styles.sectionColumn}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTitle}>Colunas</span>
            </div>
            <div className={styles.itemsList}>
              <div className={styles.optionsContainerWrapper}>
                <SortableContainer
                  items={colItems}
                  onReorder={handleReorderCols}
                  dragActivationDistance={8}
                  axis="y"
                >
                  {colItems.map((item, index) => {
                    // Para grids, usamos o LABEL como optionId
                    return (
                      <SortableChoiceOption
                        key={item.id}
                        sortableId={item.id}
                        id={item.label} // ← Usa label como ID da opção
                        label={item.label}
                        index={index + 1}
                        leadingType="number"
                        isEditing={editingCol === item.id}
                        onStartEdit={() => setEditingCol(item.id)}
                        onSaveEdit={(newLabel) =>
                          handleSaveEditCol(item.id, newLabel)
                        }
                        onCancelEdit={() => setEditingCol(null)}
                        onRemove={() => handleRemoveCol(item.id)}
                        showImageButton={false}
                        showRemoveButton={true}
                        removeDisabled={grid.cols.length <= 1}
                        themeColor={themeColor}
                        questionId={questionId} // passa questionId
                        optionType="grid-col" // especifica tipo de opção
                      />
                    );
                  })}
                </SortableContainer>
              </div>

              <AddChoiceOptionButton
                label="Adicionar coluna"
                leadingType="icon"
                onClick={handleAddCol}
                themeColor={themeColor}
                hasDragging={true}
              />
            </div>
          </div>
        </div>

        <MiniPreviewContainer>
          <GridPreview />
        </MiniPreviewContainer>
      </div>
    </div>
  );
};

export default BuilderEditableOptionGrid;
