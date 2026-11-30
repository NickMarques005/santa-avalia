import React, { useMemo } from "react";
import clsx from "clsx";
import { LuCornerDownRight, LuGitBranch, LuPlus, LuTrash2 } from "react-icons/lu";
import styles from "./SectionFlowEditor.module.scss";
import { SectionFlowEditorProps } from "./types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ConditionGroupEditor from "../ConditionGroupEditor";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";
import type {
  SectionAction,
  SectionFlow,
} from "@/features/form/types/form.types";
import {
  buildDefaultCondition,
  getLogicSources,
} from "@/features/form-builder/helpers/question/conditionalLogic.helpers";
import { collectFormFlowIssues } from "@/shared/lib/form-flow/formFlowIssues";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

const GOTO_PREFIX = "goto:";

const toValue = (action: SectionAction): string =>
  action.type === "goto" ? `${GOTO_PREFIX}${action.sectionId}` : action.type;

const fromValue = (value: string): SectionAction =>
  value.startsWith(GOTO_PREFIX)
    ? { type: "goto", sectionId: value.slice(GOTO_PREFIX.length) }
    : { type: value === "submit" ? "submit" : "continue" };

// "Após a seção X": o que fazer ao terminar a seção — padrão + regras opcionais por resposta ("Se … então …").
const SectionFlowEditor: React.FC<SectionFlowEditorProps> = ({
  sectionId,
  sectionNumber,
  themeColor = "blue",
}) => {
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const { updateSectionFlow, getSectionEndAction } = useBuilderFormActions();

  const sectionIndex = sections.findIndex((s) => s.id === sectionId);
  const section = sections[sectionIndex];

  const actionOptions = useMemo<SelectDropdownOption<string>[]>(
    () => [
      { value: "continue", label: "Continuar para a próxima seção" },
      ...sections.slice(sectionIndex + 2).map((target, offset) => ({
        value: `${GOTO_PREFIX}${target.id}`,
        label: `Ir para a seção ${sectionIndex + offset + 3}${target.title ? ` — ${target.title}` : ""}`,
      })),
      { value: "submit", label: "Enviar formulário" },
    ],
    [sections, sectionIndex],
  );

  const sources = useMemo(
    () => getLogicSources(sections, { throughSectionId: sectionId }),
    [sections, sectionId],
  );

  const issues = useMemo(() => {
    const name = `"${section?.title || `Seção ${sectionIndex + 1}`}"`;
    // Duas condições com o mesmo problema geram a mesma frase: mostra uma vez só.
    return [
      ...new Set(
        collectFormFlowIssues(sections)
          .filter((issue) => issue.startsWith(`Seção ${name}:`))
          .map((issue) => issue.slice(`Seção ${name}: `.length)),
      ),
    ];
  }, [sections, section, sectionIndex]);

  if (!section) return null;

  const defaultAction: SectionAction =
    section.flow?.default ?? { type: getSectionEndAction(sectionId) };
  const rules = section.flow?.rules ?? [];
  const dropdownClassName = clsx(themeColor && `theme-${themeColor}`);

  const save = (next: Partial<SectionFlow>) => {
    const flow: SectionFlow = {
      default: next.default ?? defaultAction,
      ...(next.rules !== undefined
        ? next.rules.length > 0
          ? { rules: next.rules }
          : {}
        : rules.length > 0
          ? { rules }
          : {}),
    };
    updateSectionFlow(sectionId, flow);
  };

  const addRule = () => {
    const lastSource = sources[sources.length - 1];
    save({
      rules: [
        ...rules,
        {
          when: {
            match: "all",
            conditions: [buildDefaultCondition(lastSource?.question)],
          },
          then: { type: "continue" },
        },
      ],
    });
  };

  return (
    <div className={styles.flow}>
      <div className={styles.defaultRow}>
        <span className={styles.label}>Após a seção {sectionNumber}</span>
        <SelectDropdown<string>
          options={actionOptions}
          selected={toValue(defaultAction)}
          onChange={(value) => save({ default: fromValue(value) })}
          placeholder="Selecionar ação"
          variant="none"
          containerDropdownStyle={{ flex: 1, maxWidth: "300px" }}
          toggleDropdownStyle={{ minWidth: "200px" }}
          dropdownClassName={dropdownClassName}
          dropdownOptionActiveClassName="theme-dropdown-option-active"
        />
      </div>

      {rules.map((rule, index) => (
        <div key={index} className={styles.rule}>
          <div className={styles.ruleHeader}>
            <LuGitBranch size={15} />
            <span>Regra {index + 1}</span>
            <button
              type="button"
              className={styles.removeRule}
              title="Remover regra"
              aria-label="Remover regra"
              onClick={() => save({ rules: rules.filter((_, i) => i !== index) })}
            >
              <LuTrash2 size={15} />
            </button>
          </div>

          <ConditionGroupEditor
            group={rule.when}
            sources={sources}
            themeColor={themeColor}
            leadLabel="Se"
            keepLastCondition
            onChange={(when) =>
              save({ rules: rules.map((r, i) => (i === index ? { ...r, when } : r)) })
            }
          />

          <div className={styles.thenRow}>
            <span className={styles.thenLabel}>
              <LuCornerDownRight size={15} aria-hidden="true" />
              então
            </span>
            <SelectDropdown<string>
              options={actionOptions}
              selected={toValue(rule.then)}
              onChange={(value) =>
                save({
                  rules: rules.map((r, i) =>
                    i === index ? { ...r, then: fromValue(value) } : r,
                  ),
                })
              }
              variant="none"
              containerDropdownStyle={{ flex: 1, maxWidth: "300px" }}
              toggleDropdownStyle={{ minWidth: "200px" }}
              dropdownClassName={dropdownClassName}
              dropdownOptionActiveClassName="theme-dropdown-option-active"
            />
          </div>
        </div>
      ))}

      {sources.length > 0 && (
        <button type="button" className={styles.addRule} onClick={addRule}>
          <LuPlus size={14} />
          Adicionar regra por resposta
        </button>
      )}

      {issues.length > 0 && (
        <ul className={styles.issues}>
          {issues.map((issue) => (
            <li key={issue}>{issue}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SectionFlowEditor;
