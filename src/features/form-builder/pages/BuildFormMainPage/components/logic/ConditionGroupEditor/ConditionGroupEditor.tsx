import React from "react";
import clsx from "clsx";
import { LuPlus, LuX } from "react-icons/lu";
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

const isEmptyValue = (value: FormCondition["value"]) =>
  value === undefined || value === null || value === "";

// Lista de condições "<pergunta> <operador> <valor>" ligadas por E/OU. Usada na visibilidade da pergunta e nas regras
// do fluxo da seção — quem chama decide quais perguntas podem ser origem (`sources`).
const ConditionGroupEditor: React.FC<ConditionGroupEditorProps> = ({
  group,
  sources,
  onChange,
  themeColor = "blue",
  leadLabel,
  keepLastCondition = false,
}) => {
  const dropdownClassName = clsx(themeColor && `theme-${themeColor}`);
  const sourceOptions = sources.map((s) => ({ value: s.id, label: s.label }));
  const isAny = group.match === "any";
  const canRemove = !keepLastCondition || group.conditions.length > 1;

  const setConditions = (conditions: FormCondition[]) =>
    onChange({ ...group, conditions });

  const updateCondition = (index: number, next: FormCondition) =>
    setConditions(group.conditions.map((c, i) => (i === index ? next : c)));

  const addCondition = () =>
    setConditions([
      ...group.conditions,
      buildDefaultCondition(sources[0]?.question),
    ]);

  const toggleMatch = () => onChange({ ...group, match: isAny ? "all" : "any" });

  if (sources.length === 0) {
    return (
      <p className={styles.empty}>
        Não há perguntas anteriores para usar como condição.
      </p>
    );
  }

  return (
    <div className={styles.editor}>
      {group.conditions.map((condition, index) => {
        const source = sources.find((s) => s.id === condition.questionId);
        const question = source?.question;
        const operatorOptions = question
          ? getOperatorOptions(question.questionType)
          : [];
        const kind = question ? getValueKind(question.questionType) : "none";
        const showValue = !!question && !isPresenceOperator(condition.operator);
        const missingValue = showValue && isEmptyValue(condition.value);

        return (
          <div key={index} className={styles.row}>
            <div className={styles.lead}>
              {index === 0 ? (
                leadLabel && <span className={styles.leadLabel}>{leadLabel}</span>
              ) : (
                // Um só conector para o grupo: trocar aqui troca todos (E = todas, OU = qualquer uma).
                <button
                  type="button"
                  className={clsx(styles.connector, isAny && styles.connectorAny)}
                  onClick={toggleMatch}
                  title={isAny ? "Trocar para E (todas precisam valer)" : "Trocar para OU (basta uma valer)"}
                >
                  {isAny ? "OU" : "E"}
                </button>
              )}
            </div>

            <div className={styles.fields}>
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

              {question ? (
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
              ) : (
                <span />
              )}

              {showValue && kind === "choice" ? (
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
              ) : showValue && (kind === "numeric" || kind === "textual") ? (
                <input
                  type={kind === "numeric" ? "number" : "text"}
                  className={clsx(
                    styles.valueInput,
                    missingValue && styles.valueInputMissing,
                    "theme-input-focus",
                  )}
                  value={
                    condition.value === undefined ? "" : String(condition.value)
                  }
                  placeholder={kind === "numeric" ? "Valor" : "Texto"}
                  aria-invalid={missingValue}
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
              ) : (
                // Mantém as colunas alinhadas quando o operador não pede valor ("foi respondida" etc.).
                <span />
              )}
            </div>

            <div className={styles.remove}>
              {canRemove && (
                <button
                  type="button"
                  className={styles.iconButton}
                  title="Remover condição"
                  aria-label="Remover condição"
                  onClick={() =>
                    setConditions(group.conditions.filter((_, i) => i !== index))
                  }
                >
                  <LuX size={16} />
                </button>
              )}
            </div>
          </div>
        );
      })}

      <div className={styles.footer}>
        <button type="button" className={styles.addButton} onClick={addCondition}>
          <LuPlus size={14} />
          Adicionar condição
        </button>
        {group.conditions.length > 1 && (
          <span className={styles.matchHint}>
            {isAny
              ? "Basta uma condição ser verdadeira."
              : "Todas as condições precisam ser verdadeiras."}
          </span>
        )}
      </div>
    </div>
  );
};

export default ConditionGroupEditor;
