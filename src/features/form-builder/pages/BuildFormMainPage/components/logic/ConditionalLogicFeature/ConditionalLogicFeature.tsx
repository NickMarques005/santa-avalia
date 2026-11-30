import React, { useMemo } from "react";
import clsx from "clsx";
import { LuGitBranch } from "react-icons/lu";
import styles from "./ConditionalLogicFeature.module.scss";
import { ConditionalLogicFeatureProps } from "./types";
import ConditionGroupEditor from "../ConditionGroupEditor";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import type { ConditionGroup } from "@/features/form/types/form-question-config.types";
import {
  emptyConditionGroup,
  getLogicSources,
} from "@/features/form-builder/helpers/question/conditionalLogic.helpers";
import { normalizeVisibilityRule } from "@/shared/lib/form-flow/formFlow";
import { collectFormFlowIssues } from "@/shared/lib/form-flow/formFlowIssues";

// Painel "Lógica condicional" da pergunta: "Mostrar esta pergunta se …". A origem só pode ser uma pergunta anterior.
// Pergunta oculta não é exigida nem pontuada — o peso dela é redistribuído entre as visíveis da seção.
const ConditionalLogicFeature: React.FC<ConditionalLogicFeatureProps> = ({
  sectionId,
  questionId,
  themeColor = "blue",
}) => {
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const { updateQuestion } = useBuilderFormActions();

  const question = useMemo(() => {
    const content = sections
      .find((s) => s.id === sectionId)
      ?.content.find((c) => c.id === questionId);
    return content && isFormQuestion(content) ? content : null;
  }, [sections, sectionId, questionId]);

  const sources = useMemo(
    () => getLogicSources(sections, { beforeQuestionId: questionId }),
    [sections, questionId],
  );

  const issues = useMemo(() => {
    const label = `"${question?.question || "Pergunta sem título"}": lógica condicional — `;
    return collectFormFlowIssues(sections)
      .filter((issue) => issue.startsWith(label))
      .map((issue) => issue.slice(label.length))
      .filter((issue, i, all) => all.indexOf(issue) === i);
  }, [sections, question]);

  if (!question) return null;

  const group =
    normalizeVisibilityRule(question.conditional?.visibleIf) ??
    emptyConditionGroup();

  const handleChange = (next: ConditionGroup) =>
    updateQuestion(sectionId, questionId, {
      // Sem nenhuma condição a pergunta volta a aparecer sempre.
      conditional: next.conditions.length > 0 ? { visibleIf: next } : undefined,
    });

  return (
    <div
      className={clsx(styles.container, `theme-${themeColor}`)}
      onClick={(e) => e.stopPropagation()}
    >
      <div className={styles.header}>
        <LuGitBranch size={16} color="#6b7280" />
        <span className={styles.title}>Lógica condicional</span>
      </div>

      <span className={styles.label}>Mostrar esta pergunta se</span>
      <ConditionGroupEditor
        group={group}
        sources={sources}
        themeColor={themeColor}
        onChange={handleChange}
      />

      {question.weight?.enabled && (
        <p className={styles.hint}>
          Se esta pergunta ficar oculta, o peso dela é redistribuído entre as
          demais perguntas da seção.
        </p>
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

export default ConditionalLogicFeature;
