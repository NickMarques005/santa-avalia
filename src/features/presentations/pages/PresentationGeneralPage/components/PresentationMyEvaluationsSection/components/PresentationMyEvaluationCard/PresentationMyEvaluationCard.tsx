import React from "react";
import { TbFileDescription } from "react-icons/tb";
import { LuEye, LuLogOut, LuPencilLine } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import ProjectThumb from "@/features/projects/components/ProjectThumb";
import EvaluationStatusPill from "@/features/evaluations/components/_shared/EvaluationStatusPill";
import EvaluationStopwatchChip from "@/features/evaluations/components/_shared/EvaluationStopwatch/EvaluationStopwatchChip";
import type { PresentationEvaluationItem, PresentationProject } from "@/features/presentations/types/presentation.types";
import { OPEN_STATUSES, formatGrade } from "../../../../helpers/presentationEvaluation.helpers";
import styles from "./PresentationMyEvaluationCard.module.scss";

export type MyEvaluationAction = "evaluate" | "view" | "revise" | "release";

interface PresentationMyEvaluationCardProps {
  item: PresentationEvaluationItem;
  project?: PresentationProject;
  // Modo "um projeto por vez": ainda não é a vez deste projeto.
  waiting: boolean;
  // A apresentação está em andamento (dá para responder).
  isLive: boolean;
  canRevise: boolean;
  // "Tempo por projeto" (só com a apresentação em andamento); null = sem cronômetro.
  timerMinutes: number | null;
  onAction: (item: PresentationEvaluationItem, action: MyEvaluationAction) => void;
}

// Uma avaliação minha. O foco é a avaliação (ícone + formulário no título); o projeto avaliado vem na linha menor,
// com a capa/ilustração dele. Depois: status, nota e a ação da vez.
const PresentationMyEvaluationCard: React.FC<PresentationMyEvaluationCardProps> = ({
  item,
  project,
  waiting,
  isLive,
  canRevise,
  timerMinutes,
  onAction,
}) => {
  const form = project?.forms?.find((f) => f.id === item.formId);
  const grade = formatGrade(item.finalGrade);
  const isDone = item.status === "completed";
  const canAnswer = isLive && !waiting && OPEN_STATUSES.includes(item.status);

  return (
    <li className={styles.card} data-thumb-host>
      <span className={styles.icon} aria-hidden="true">
        <TbFileDescription size={22} />
      </span>

      <div className={styles.body}>
        <div className={styles.head}>
          <span className={styles.titleBlock}>
            <span className={styles.title} title={form?.title}>
              {form?.title ?? "Formulário"}
            </span>
            {!!form?.questionCount && (
              <span className={styles.questions}>
                {form.questionCount} {form.questionCount === 1 ? "pergunta" : "perguntas"}
              </span>
            )}
          </span>
          {grade && (
            <span className={styles.grade} title="Nota da avaliação">
              {grade}
            </span>
          )}
        </div>

        <span className={styles.project} title={project?.name}>
          <ProjectThumb url={project?.image?.url} size={22} />
          <span className={styles.projectName}>{project?.name ?? "Projeto"}</span>
        </span>

        <div className={styles.footer}>
          <span className={styles.status}>
            <EvaluationStatusPill status={item.status} label={waiting ? "Aguardando a vez" : undefined} />
            <EvaluationStopwatchChip
              timer={item.timer}
              durationMinutes={timerMinutes}
              finished={!OPEN_STATUSES.includes(item.status)}
            />
          </span>
          <span className={styles.actions}>
            {isDone && (
              <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuEye} onClick={() => onAction(item, "view")}>
                Ver
              </Button>
            )}
            {isDone && canRevise && (
              <Button size="sm" variant="ghost" leftIcon={LuPencilLine} onClick={() => onAction(item, "revise")}>
                Revisar
              </Button>
            )}
            {/* Pegou a vaga de um formulário aberto: pode devolvê-la enquanto não enviou. */}
            {isLive && item.claimed && !isDone && (
              <Button
                size="sm"
                variant="ghost"
                scheme="neutral"
                iconOnly
                leftIcon={LuLogOut}
                aria-label="Desistir deste formulário"
                title="Desistir deste formulário"
                onClick={() => onAction(item, "release")}
              />
            )}
            {canAnswer && (
              <Button size="sm" onClick={() => onAction(item, "evaluate")}>
                {item.status === "in_progress" ? "Continuar" : "Avaliar"}
              </Button>
            )}
            {!isDone && !isLive && item.status === "in_progress" && (
              <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuEye} onClick={() => onAction(item, "view")}>
                Ver
              </Button>
            )}
          </span>
        </div>
      </div>
    </li>
  );
};

export default PresentationMyEvaluationCard;
