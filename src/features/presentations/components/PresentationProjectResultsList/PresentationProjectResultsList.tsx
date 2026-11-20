import React, { useState } from "react";
import clsx from "clsx";
import { FaUser } from "react-icons/fa";
import { LuChevronDown, LuTrophy } from "react-icons/lu";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import ExternalEvaluatorBadge from "@/features/external-evaluation/components/ExternalEvaluatorBadge";
import ProjectCoverAvatar from "@/shared/components/display/ranking/ProjectCoverAvatar";
import {
  PROJECT_RESULT_STATE_LABEL,
  formatResultGrade,
  gradeBarPercent,
  projectDisplayName,
  projectResultState,
} from "@/features/presentations/helpers/presentationResults";
import type {
  PresentationProjectResult,
  PresentationResultEvaluation,
} from "@/features/presentations/types/presentation.types";
import styles from "./PresentationProjectResultsList.module.scss";

interface PresentationProjectResultsListProps {
  /** Projetos da página: os do ranking primeiro (pela posição) e depois os sem nota. */
  projects: PresentationProjectResult[];
  /** Avaliações dos projetos listados (gestão: todas; participante: só as próprias). */
  evaluations: PresentationResultEvaluation[];
  maxGrade: number;
  /** Mostra cada avaliação enviada ao abrir o projeto. */
  showEvaluations: boolean;
  /** Avatar do projeto na linha (página de resultados). */
  showImage?: boolean;
  /**
   * `true` (card da aba Geral): posição e barra de nota, ranking primeiro. `false` ("Projetos que participaram"):
   * só os projetos, sem posição nem barra — a linha mostra as avaliações enviadas e a nota (ou o motivo de não ter).
   */
  ranked?: boolean;
  busy?: boolean;
}

// Lista de projetos do resultado. Quem só recebeu respostas (form de coleta) ou nada ainda fica sem nota. Ao abrir:
// nota por formulário e (para a gestão) cada avaliação enviada, com nota ou só respondida.
const PresentationProjectResultsList: React.FC<PresentationProjectResultsListProps> = ({
  projects,
  evaluations,
  maxGrade,
  showEvaluations,
  showImage = false,
  ranked = true,
  busy = false,
}) => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <ol className={styles.list} aria-busy={busy}>
      {projects.map((project) => {
        const isOpen = expanded === project.projectId;
        const name = projectDisplayName(project);
        const state = projectResultState(project);
        const rows = showEvaluations
          ? evaluations.filter((row) => row.projectId === project.projectId && row.status === "completed")
          : [];
        const forms = project.forms ?? [];
        const passedLabel = project.passed == null ? null : project.passed ? "Aprovado" : "Reprovado";
        // Projeto sem nota com um form só: a lista repetiria a contagem da linha — o título vai junto da avaliação.
        const showFormsList = state === "ranked" ? forms.length > 0 : forms.length > 1;
        const showFormOnEvaluation = forms.length > 1 || !showFormsList;
        const podium = project.position !== null && project.position <= 3 ? project.position : undefined;
        return (
          <li key={project.projectId} className={clsx(styles.item, isOpen && styles.itemOpen)}>
            <button
              type="button"
              className={styles.row}
              aria-expanded={isOpen}
              onClick={() => setExpanded(isOpen ? null : project.projectId)}
            >
              {ranked && (
                <span className={styles.position} data-podium={podium} data-state={state}>
                  {project.position === 1 ? <LuTrophy size={14} /> : (project.position ?? "—")}
                </span>
              )}
              {showImage && <ProjectCoverAvatar image={project.image ?? null} size="sm" />}
              <span className={styles.info}>
                <span className={styles.name} title={name}>
                  {name}
                </span>
                {ranked && state === "ranked" ? (
                  <span className={styles.bar}>
                    <span style={{ width: `${gradeBarPercent(project.grade, maxGrade)}%` }} />
                  </span>
                ) : ranked ? (
                  <span className={styles.stateLabel} data-state={state}>
                    {PROJECT_RESULT_STATE_LABEL[state as Exclude<typeof state, "ranked">]} · fora do ranking
                  </span>
                ) : (
                  <span className={styles.stateLabel}>
                    {project.submittedCount}/{project.totalCount}{" "}
                    {project.totalCount === 1 ? "avaliação enviada" : "avaliações enviadas"}
                    {passedLabel && ` · ${passedLabel}`}
                  </span>
                )}
              </span>
              {ranked || state === "ranked" ? (
                <span
                  className={styles.grade}
                  data-passed={project.passed == null ? undefined : String(project.passed)}
                  title={project.grade === null ? "Sem nota" : project.passed == null ? undefined : project.passed ? "Aprovado" : "Reprovado"}
                >
                  {formatResultGrade(project.grade)}
                </span>
              ) : (
                <span className={styles.statePill} data-state={state}>
                  {PROJECT_RESULT_STATE_LABEL[state]}
                </span>
              )}
              <LuChevronDown size={14} className={clsx(styles.chevron, isOpen && styles.chevronOpen)} />
            </button>

            {isOpen && (
              <div
                className={clsx(
                  styles.details,
                  ranked ? showImage && styles.detailsWithImage : showImage ? styles.detailsPlainWithImage : styles.detailsPlain,
                )}
              >
                {/* Com a barra na linha, a contagem e a situação ficam aqui; sem ranking elas já estão na linha. */}
                {ranked && (
                  <span className={styles.detailsMeta}>
                    {project.submittedCount}/{project.totalCount} enviadas
                    {passedLabel && ` · ${passedLabel}`}
                  </span>
                )}
                {showFormsList && (
                  <ul className={styles.forms}>
                    {forms.map((form) => (
                      <li key={form.formId}>
                        <span className={styles.formTitle}>{form.title || "Formulário"}</span>
                        <span className={clsx(form.grade === null && styles.muted)}>
                          {/* Projeto sem nota: todos os forms estão sem nota, então o que diferencia é o envio. */}
                          {state !== "ranked"
                            ? `${form.submittedCount}/${form.totalCount} enviadas`
                            : form.grade !== null
                              ? formatResultGrade(form.grade)
                              : form.submittedCount > 0
                                ? "Sem nota"
                                : "Sem envio"}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {rows.length > 0 ? (
                  <ul className={clsx(styles.evaluations, (showFormsList || ranked) && styles.evaluationsDivided)}>
                    {rows.map((row) => (
                      <li key={row.id} className={styles.evaluation}>
                        <span className={styles.evaluationHead}>
                          <AvatarWrap
                            src={row.evaluatorAvatar ?? undefined}
                            alt={row.evaluatorName || "Avaliador"}
                            icon={FaUser}
                            shape="circle"
                            size={22}
                            fallbackIconSize={10}
                            scheme="gray"
                          />
                          <strong>{row.evaluatorName || "Avaliador"}</strong>
                          {row.isExternal && <ExternalEvaluatorBadge />}
                          {row.grade !== null ? (
                            <span className={styles.evaluationGrade}>{formatResultGrade(row.grade)}</span>
                          ) : (
                            // Só distingue quando o projeto mistura avaliações com e sem nota.
                            state === "ranked" && (
                              <span className={styles.answeredTag} title="Avaliação enviada sem nota (formulário de coleta)">
                                Respondida
                              </span>
                            )
                          )}
                        </span>
                        {showFormOnEvaluation && (
                          <span className={styles.evaluationForm}>{row.formTitle || "Formulário"}</span>
                        )}
                        {row.generalFeedback && <span className={styles.feedback}>“{row.generalFeedback}”</span>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  !showFormsList && (
                    <span className={styles.detailsMeta}>
                      {forms.length ? `Formulário: ${forms[0].title || "Formulário"}` : "Nenhum formulário vinculado."}
                    </span>
                  )
                )}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
};

export default PresentationProjectResultsList;
