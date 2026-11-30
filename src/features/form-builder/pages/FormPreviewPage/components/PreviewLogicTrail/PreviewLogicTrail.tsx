import React, { useMemo, useState } from "react";
import clsx from "clsx";
import { LuChevronDown, LuEyeOff, LuGitBranch, LuSkipForward } from "react-icons/lu";
import styles from "./PreviewLogicTrail.module.scss";
import type { FormSection } from "@/features/form/types/form.types";
import type { FormResponses } from "@/features/form/types/form.response.types";
import { toAnswersByQuestionId } from "@/shared/lib/form-flow/formFlow";
import { explainFormFlow, type FlowJumpCause } from "@/shared/lib/form-flow/formFlowTrail";

interface PreviewLogicTrailProps {
  // Todas as seções do formulário (não só as ativas): é delas que sai o que foi pulado.
  sections: FormSection[];
  responses: FormResponses;
}

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

const describeCause = (cause: FlowJumpCause | null): string => {
  if (!cause) return "fora do caminho atual";
  const origin =
    cause.ruleNumber === null
      ? `a ação padrão da seção ${cause.fromSectionNumber}`
      : `a regra ${cause.ruleNumber} da seção ${cause.fromSectionNumber}`;
  return cause.action === "submit" ? `${origin} envia o formulário antes` : `pulada por ${origin}`;
};

// Só na prévia do builder: explica o que a lógica condicional escondeu ou pulou com as respostas atuais.
const PreviewLogicTrail: React.FC<PreviewLogicTrailProps> = ({ sections, responses }) => {
  const [expanded, setExpanded] = useState(false);
  const trail = useMemo(
    () => explainFormFlow(sections, toAnswersByQuestionId(responses)),
    [sections, responses],
  );

  if (!trail.hasLogic) return null;

  const { skippedSections, hiddenQuestions } = trail;
  const hasEffects = skippedSections.length > 0 || hiddenQuestions.length > 0;
  const summary = hasEffects
    ? [
        skippedSections.length > 0 && plural(skippedSections.length, "seção pulada", "seções puladas"),
        hiddenQuestions.length > 0 && plural(hiddenQuestions.length, "pergunta oculta", "perguntas ocultas"),
      ]
        .filter(Boolean)
        .join(" · ")
    : "Caminho completo";

  return (
    <div className={styles.trail}>
      {expanded && (
        <div className={styles.card} id="preview-logic-trail">
          <div className={styles.cardHeader}>
            <strong>Lógica condicional</strong>
            <span>Com as respostas atuais · visível só na prévia</span>
          </div>

          {!hasEffects ? (
            <p className={styles.empty}>Nenhuma seção pulada e nenhuma pergunta oculta agora.</p>
          ) : (
            <ul className={styles.list}>
              {skippedSections.map((section) => (
                <li key={section.id} className={styles.item}>
                  <LuSkipForward size={14} className={styles.itemIcon} aria-hidden="true" />
                  <span>
                    <strong>
                      Seção {section.number}
                      {section.title && ` — ${section.title}`}
                    </strong>
                    <span className={styles.reason}>{describeCause(section.cause)}</span>
                  </span>
                </li>
              ))}
              {hiddenQuestions.map((question) => (
                <li key={question.id} className={styles.item}>
                  <LuEyeOff size={14} className={styles.itemIcon} aria-hidden="true" />
                  <span>
                    <strong>{question.label}</strong>
                    <span className={styles.reason}>
                      oculta na seção {question.sectionNumber} — as condições dela não foram atendidas
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <button
        type="button"
        className={clsx(styles.pill, hasEffects && styles.pillActive)}
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls="preview-logic-trail"
      >
        <LuGitBranch size={14} aria-hidden="true" />
        <span>{summary}</span>
        <LuChevronDown size={14} className={clsx(styles.chevron, expanded && styles.chevronOpen)} aria-hidden="true" />
      </button>
    </div>
  );
};

export default PreviewLogicTrail;
