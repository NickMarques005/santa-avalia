import React, { useEffect, useState } from "react";
import { LuRocket } from "react-icons/lu";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import CustomRadioButtonField from "@/shared/components/controls/input/CustomRadioButtonField";
import MarkupText from "@/shared/components/display/text/MarkupText";
import { useFormRevision } from "@/features/form-builder/hooks/revision/useFormRevision";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { scrollBuilderItemIntoView } from "@/features/form-builder/helpers/builder/builderDataAttributes.helper";
import type {
  FormRevisionChangeKind,
  FormRevisionDiff,
  NewQuestionsPolicy,
} from "@/resources/api/services/forms/formRevision.api";
import styles from "./FormRevision.module.scss";

interface PublishFormRevisionPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const CHANGE_LABELS: Record<FormRevisionChangeKind, string> = {
  section_added: "Seção adicionada",
  section_removed: "Seção removida",
  section_edited: "Seção editada",
  question_added: "Pergunta nova",
  question_removed: "Pergunta removida",
  question_edited: "Pergunta editada",
  question_moved: "Pergunta movida",
  question_scoring_changed: "Pontuação alterada",
  scoring_rebalanced: "Pesos recalculados",
  order_changed: "Ordem alterada",
  logic_changed: "Lógica alterada",
  content_changed: "Textos/mídias",
  max_score_changed: "Escala da nota",
  form_scoring_changed: "Pontuação do formulário",
};

const MAX_CHANGES_SHOWN = 8;

// Prévia + publicação da revisão. Abrir o painel salva o pendente e pede a comparação ao servidor (a mesma regra que a
// publicação aplica): bloqueios impedem publicar; perguntas removidas com resposta aparecem aqui — publicar por este
// painel é a confirmação; perguntas novas, com avaliações já enviadas, pedem a escolha "fora da nota" × "reabrir".
const PublishFormRevisionPanel: React.FC<PublishFormRevisionPanelProps> = ({ isOpen, onClose }) => {
  const { loadDiff, publish, isWorking, isLibraryForm } = useFormRevision();
  const [diff, setDiff] = useState<FormRevisionDiff | null>(null);
  const [policy, setPolicy] = useState<NewQuestionsPolicy>("not_applicable");
  const [showAllChanges, setShowAllChanges] = useState(false);
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const selectItem = useFormBuilderStore((s) => s.selectItem);

  // Leva à pergunta do bloqueio no construtor; sem a pergunta no rascunho, o bloqueio fica só como texto.
  const sectionIdOf = (questionId?: string) =>
    questionId ? sections.find((section) => section.content.some((content) => content.id === questionId))?.id : undefined;

  const goToQuestion = (questionId: string, sectionId: string) => {
    selectItem({ id: questionId, type: "question", sectionId });
    onClose();
    requestAnimationFrame(() => scrollBuilderItemIntoView(questionId, "question", { block: "center" }));
  };

  useEffect(() => {
    if (!isOpen) return;
    setDiff(null);
    setPolicy("not_applicable");
    setShowAllChanges(false);
    let cancelled = false;
    void loadDiff().then((result) => {
      if (cancelled) return;
      if (result) setDiff(result);
      else onClose(); // o erro já virou toast
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const blocked = !!diff && (diff.blocks.length > 0 || !!diff.publishIssue);
  const askPolicy = !!diff && diff.addedQuestionIds.length > 0 && diff.counts.completedNotDiscarded > 0;

  const handleConfirm = async () => {
    if (!diff || blocked) return onClose();
    const result = await publish(policy, true);
    if (result) onClose();
  };

  const description = !diff
    ? "Comparando o rascunho com a versão publicada…"
    : blocked
      ? "Esta revisão ainda não pode ir ao ar. Ajuste os pontos abaixo no rascunho e tente de novo."
      : !diff.hasChanges
        ? isLibraryForm
          ? "O rascunho é igual à versão publicada. Publicar só fecha a revisão."
          : "O rascunho é igual à versão publicada. Publicar só fecha a revisão (e libera respostas pausadas)."
        : isLibraryForm
          ? "A versão publicada passa a ser esta. As apresentações em rascunho que usam este formulário vão oferecer Atualizar."
          : diff.affectsGrades && diff.counts.completed > 0
            ? `As ${diff.counts.completed} avaliação(ões) já enviadas terão a nota recalculada com a versão nova.`
            : "As mudanças vão ao ar para todos os avaliadores.";

  return (
    <ConfirmationFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={handleConfirm}
      isLoading={isWorking}
      title={blocked ? "Revisão com pendências" : "Publicar revisão?"}
      description={description}
      confirmText={!diff ? "Aguarde" : blocked ? "Voltar ao rascunho" : "Publicar revisão"}
      cancelText="Cancelar"
      icon={LuRocket}
      danger={!!diff && !blocked && diff.removedAnsweredQuestions.length > 0}
    >
      {diff && (
        <div className={styles.diff}>
          {diff.publishIssue && <p className={styles.blockItem}>{diff.publishIssue}</p>}

          {diff.blocks.length > 0 && (
            <section className={styles.diffSection}>
              <h4 className={styles.diffTitle}>Não pode ir ao ar com respostas já dadas</h4>
              <ul className={styles.diffList}>
                {diff.blocks.map((block, index) => {
                  const sectionId = sectionIdOf(block.questionId);
                  return (
                    <li key={`${block.code}-${block.questionId ?? index}`} className={styles.blockItem}>
                      <MarkupText message={block.message} />{" "}
                      {block.questionId && sectionId && (
                        <button type="button" className={styles.showMore} onClick={() => goToQuestion(block.questionId!, sectionId)}>
                          Ir para a pergunta
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {!blocked && diff.removedAnsweredQuestions.length > 0 && (
            <section className={styles.diffSection}>
              <h4 className={styles.diffTitle}>Perguntas removidas que já têm respostas</h4>
              <ul className={styles.diffList}>
                {diff.removedAnsweredQuestions.map((question) => (
                  <li key={question.questionId} className={styles.warningItem}>
                    <strong>{question.title}</strong> — {question.answeredCount} resposta(s) ficam guardadas e saem da nota.
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!blocked && askPolicy && (
            <section className={styles.diffSection}>
              <h4 className={styles.diffTitle}>
                {diff.addedQuestionIds.length} pergunta(s) nova(s) × {diff.counts.completedNotDiscarded} avaliação(ões) já enviada(s)
              </h4>
              <div className={styles.policyOptions}>
                <CustomRadioButtonField
                  name="new-questions-policy"
                  value="not_applicable"
                  checked={policy === "not_applicable"}
                  onChange={() => setPolicy("not_applicable")}
                  label="Deixar fora da nota de quem já enviou (as perguntas novas valem para quem ainda não enviou)"
                  labelFontSize="0.85rem"
                />
                <CustomRadioButtonField
                  name="new-questions-policy"
                  value="reopen"
                  checked={policy === "reopen"}
                  onChange={() => setPolicy("reopen")}
                  label="Reabrir as avaliações enviadas para responderem as perguntas novas (as respostas atuais ficam)"
                  labelFontSize="0.85rem"
                />
              </div>
            </section>
          )}

          {diff.changes.length > 0 && (
            <section className={styles.diffSection}>
              <h4 className={styles.diffTitle}>Mudanças ({diff.changes.length})</h4>
              <ul className={styles.diffList}>
                {(showAllChanges ? diff.changes : diff.changes.slice(0, MAX_CHANGES_SHOWN)).map((change, index) => (
                  <li key={`${change.kind}-${change.questionId ?? change.sectionId ?? index}`}>
                    <span className={styles.changeKind}>{CHANGE_LABELS[change.kind]}</span> <MarkupText message={change.title} />
                  </li>
                ))}
                {!showAllChanges && diff.changes.length > MAX_CHANGES_SHOWN && (
                  <li>
                    <button type="button" className={styles.showMore} onClick={() => setShowAllChanges(true)}>
                      Ver mais {diff.changes.length - MAX_CHANGES_SHOWN}
                    </button>
                  </li>
                )}
              </ul>
            </section>
          )}
        </div>
      )}
    </ConfirmationFloatingPanel>
  );
};

export default PublishFormRevisionPanel;
