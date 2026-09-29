import React, { useCallback, useEffect, useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import clsx from "clsx";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import BuilderDropBackground from "@/features/form-builder/components/drop/BuilderDropBackground";
import styles from "./RubricLevelItem.module.scss";
import { RubricLevelItemProps } from "./types";
import {
  LuChevronDown,
  LuChevronUp,
  LuGripVertical,
  LuTrash2,
} from "react-icons/lu";
import { TbAlignLeft, TbHash, TbTag, TbTarget } from "react-icons/tb";

const RubricLevelItem: React.FC<RubricLevelItemProps> = ({
  level,
  index,
  maxPoints,
  onUpdate,
  onRemove,
  canRemove,
  isCollapsed,
  onToggleCollapse,
  themeColor = "blue",
  overlayHeight,
}) => {
  // Hook do sortable
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: level.id,
  });

  // Estilo básico do DND
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Estado local em string pro input de pontuação — evita que o campo
  // vire "0" assim que o usuário apaga o valor (o que fazia o próximo
  // dígito ser digitado DEPOIS do 0, ex: "01,7" em vez de "1,7"). O valor
  // só é validado/arredondado/commitado no blur.
  const [pointsInput, setPointsInput] = useState(level.points.toString());

  useEffect(() => {
    setPointsInput(level.points.toString());
  }, [level.points]);

  const commitPoints = useCallback(
    (rawValue: string) => {
      const parsed = parseFloat(rawValue);
      const clamped = isNaN(parsed)
        ? 0
        : Math.min(maxPoints, Math.max(0, parsed));
      const rounded = Math.round(clamped * 100) / 100;

      setPointsInput(rounded.toString());
      onUpdate(level.id, { points: rounded });
    },
    [level.id, maxPoints, onUpdate],
  );

  // Se estiver dragging, mostra apenas o dropzone
  if (isDragging) {
    return (
      <div ref={setNodeRef} style={style} className={styles.levelItem}>
        <BuilderDropBackground
          themeColor={themeColor}
          isSection={false}
          minHeight={overlayHeight}
          className={styles.rubricCustomDropzone}
        />
      </div>
    );
  }

  // Renderização normal
  return (
    <div ref={setNodeRef} style={style} className={styles.levelItem}>
      {/* Header com Drag Handle */}
      <div className={clsx(styles.dragHandleHeader)}>
        {/* Área clicável para drag - cursor grab */}
        <div
          className={styles.levelHeaderContainer}
          {...attributes}
          {...listeners}
          style={{
            cursor: "grab",
          }}
        >
          <div className={styles.levelTitleContainer}>
            <LuGripVertical size={22} color="currentColor" />
            <div className={clsx(styles.levelBadge)}>
              <TbHash size={14} color="currentColor" />
              <span className={styles.levelNumber}>Nível {index + 1}</span>
            </div>
          </div>

          {/* Badge do título quando colapsado */}
          {isCollapsed && (
            <div className={styles.levelLabelBadge}>
              <span>{level.label || "Nível sem título"}</span>
            </div>
          )}
        </div>

        {/* Ações do header */}
        <div className={styles.headerActions}>
          <IconToggleButton
            icon={isCollapsed ? LuChevronDown : LuChevronUp}
            iconSize={18}
            ariaLabel={isCollapsed ? "Expandir" : "Colapsar"}
            variant="outline"
            scheme="neutral"
            size="sm"
            onClick={() => onToggleCollapse(level.id)}
          />

          {canRemove && (
            <IconToggleButton
              icon={LuTrash2}
              iconSize={16}
              ariaLabel="Remover nível"
              scheme="danger"
              size="sm"
              onClick={() => onRemove(level.id)}
            />
          )}
        </div>
      </div>

      {/* Conteúdo do nível (quando expandido) */}
      {!isCollapsed && (
        <div className={styles.levelContent}>
          <div className={styles.levelFields}>
            {/* Campo: Título do nível */}
            <div className={styles.fieldGroup}>
              <label
                htmlFor={`level-label-${level.id}`}
                className={styles.fieldLabel}
              >
                <TbTag size={14} color="#6b7280" />
                Título do nível
              </label>
              <FormInputField
                id={`level-label-${level.id}`}
                type="text"
                value={level.label}
                onChange={(e) =>
                  onUpdate(level.id, {
                    label: e.target.value,
                  })
                }
                placeholder="Ex: Excelente, Bom, Regular..."
                variant="default"
                theme="form"
                wrapperClassName="theme-input-focus"
              />
            </div>

            {/* Campo: Descrição */}
            <div className={styles.fieldGroup}>
              <label
                htmlFor={`level-description-${level.id}`}
                className={styles.fieldLabel}
              >
                <TbAlignLeft size={14} color="#6b7280" />
                Descrição dos critérios
              </label>
              <FormInputField
                id={`level-description-${level.id}`}
                type="textarea"
                value={level.description}
                onChange={(e) =>
                  onUpdate(level.id, {
                    description: e.target.value,
                  })
                }
                placeholder="Descreva o que caracteriza este nível de desempenho"
                variant="default"
                theme="form"
                wrapperClassName="theme-input-focus"
              />
            </div>

            {/* Campo: Pontuação do nível */}
            <div className={styles.fieldGroup}>
              <label
                htmlFor={`level-points-${level.id}`}
                className={styles.fieldLabel}
              >
                <TbTarget size={14} color="#6b7280" />
                Pontuação deste nível
              </label>
                  <FormInputField
                    id={`level-points-${level.id}`}
                    type="number"
                    value={pointsInput}
                    onChange={(e) => setPointsInput(e.target.value)}
                    onBlur={() => commitPoints(pointsInput)}
                    min={0}
                    max={maxPoints}
                    step={0.1}
                    variant="default"
                    theme="form"
                    wrapperClassName="theme-input-focus"
                  />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RubricLevelItem;
