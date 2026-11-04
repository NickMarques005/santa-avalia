import React from "react";
import clsx from "clsx";
import { LuPlus, LuTrash2 } from "react-icons/lu";
import styles from "./ConditionGroupEditor.module.scss";
import { ConditionGroupEditorProps } from "./types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import type {
  ConditionOperator,
  FormCondition,
} from "@/features/form/types/form-question-config.types";
import {
  buildDefaultCondition,
  getChoiceValueOptions,
  getOperatorOptions,
  getValueKind,
  isPresenceOperator,
} from "@/features/form-builder/helpers/question/conditionalLogic.helpers";

const MATCH_OPTIONS = [
  { value: "all", label: "todas as condições forem verdadeiras" },
  { value: "any", label: "qualquer condição for verdadeira" },
];

// Lista de condições "<pergunta> <operador> <valor>" com "todas"/"qualquer". Usada na visibilidade da pergunta e nas
// regras do fluxo da seção — quem chama decide quais perguntas podem ser origem (`sources`).
const ConditionGroupEditor: React.FC<ConditionGroupEditorProps> = ({
  group,
  sources,
  onChange,
  themeColor = "blue",
  matchPrefix = "Quando",
}) => {
  const dropdownClassName = clsx(themeColor && `theme-${themeColor}`);
  const sourceOptions = sources.map((s) => ({ value: s.id, label: s.label }));

  const setConditions = (conditions: FormCondition[]) =>
    onChange({ ...group, conditions });

  const updateCondition = (index: number, next: FormCondition) =>
    setConditions(group.conditions.map((c, i) => (i === index ? next : c)));

  const addCondition = () =>
    setConditions([
      ...group.conditions,
      buildDefaultCondition(sources[0]?.question),
    ]);

  if (sources.length === 0) {
    return (
      <p className={styles.empty}>
        Não há perguntas anteriores para usar como condição.
      </p>
    );
  }

  return (
    <div className={styles.editor}>
      {group.conditions.length > 1 && (
        <div className={styles.matchRow}>
          <span>{matchPrefix}</span>
          <SelectDropdown<string>
            options={MATCH_OPTIONS}
            selected={group.match}
            onChange={(match) =>
              onChange({ ...group, match: match as "all" | "any" })
            }
            variant="none"
            dropdownClassName={dropdownClassName}
            dropdownOptionActiveClassName="theme-dropdown-option-active"
            toggleDropdownStyle={{ minWidth: "240px" }}
          />
        </div>
      )}

      {group.conditions.map((condition, index) => {
        const source = sources.find((s) => s.id === condition.questionId);
        const question = source?.question;
        const operatorOptions = question
          ? getOperatorOptions(question.questionType)
          : [];
        const kind = question ? getValueKind(question.questionType) : "none";
        const showValue = !!question && !isPresenceOperator(condition.operator);

        return (
          <div key={index} className={styles.row}>
            <div className={styles.cell}>
              <SelectDropdown<string>
                options={sourceOptions}
                selected={source ? condition.questionId : undefined}
                placeholder="Escolher pergunta"
                onChange={(questionId) => {
                  const next = sources.find((s) => s.id === questionId);
                  updateCondition(index, buildDefaultCondition(next?.question));
                }}
                variant="none"
                dropdownClassName={dropdownClassName}
                dropdownOptionActiveClassName="theme-dropdown-option-active"
              />
            </div>

            {question && (
              <div className={styles.cell}>
                <SelectDropdown<ConditionOperator>
                  options={operatorOptions}
                  selected={condition.operator}
                  onChange={(operator) =>
                    updateCondition(index, {
                      ...condition,
                      operator,
                      value: isPresenceOperator(operator)
                        ? undefined
                        : condition.value,
                    })
                  }
                  variant="none"
                  dropdownClassName={dropdownClassName}
                  dropdownOptionActiveClassName="theme-dropdown-option-active"
                />
              </div>
            )}

            {showValue && kind === "choice" && (
              <div className={styles.cell}>
                <SelectDropdown<string>
                  options={getChoiceValueOptions(question)}
                  selected={
                    condition.value === undefined
                      ? undefined
                      : String(condition.value)
                  }
                  placeholder="Escolher opção"
                  onChange={(value) =>
                    updateCondition(index, { ...condition, value })
                  }
                  variant="none"
                  dropdownClassName={dropdownClassName}
                  dropdownOptionActiveClassName="theme-dropdown-option-active"
                />
              </div>
            )}

            {showValue && (kind === "numeric" || kind === "textual") && (
              <div className={styles.cell}>
                <input
                  type={kind === "numeric" ? "number" : "text"}
                  className={clsx(styles.valueInput, "theme-input-focus")}
                  value={
                    condition.value === undefined ? "" : String(condition.value)
                  }
                  placeholder={kind === "numeric" ? "Valor" : "Texto"}
                  onChange={(e) =>
                    updateCondition(index, {
                      ...condition,
                      value:
                        kind === "numeric" && e.target.value !== ""
                          ? Number(e.target.value)
                          : e.target.value,
                    })
                  }
                />
              </div>
            )}

            <button
              type="button"
              className={styles.iconButton}
              title="Remover condição"
              aria-label="Remover condição"
              onClick={() =>
                setConditions(group.conditions.filter((_, i) => i !== index))
              }
            >
              <LuTrash2 size={16} />
            </button>
          </div>
        );
      })}

      <button type="button" className={styles.addButton} onClick={addCondition}>
        <LuPlus size={14} />
        Adicionar condição
      </button>
    </div>
  );
};

export default ConditionGroupEditor;
