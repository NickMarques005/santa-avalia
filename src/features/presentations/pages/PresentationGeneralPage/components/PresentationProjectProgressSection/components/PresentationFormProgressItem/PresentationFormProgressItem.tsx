import React, { useState } from "react";
import clsx from "clsx";
import { FaUser } from "react-icons/fa";
import { TbFileDescription } from "react-icons/tb";
import { LuChevronDown, LuDoorOpen, LuEye } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import Button from "@/shared/components/controls/toggle/button/Button";
import EvaluationStatusPill from "@/features/evaluations/components/_shared/EvaluationStatusPill";
import ExternalEvaluatorBadge from "@/features/external-evaluation/components/ExternalEvaluatorBadge";
import EvaluationStopwatchChip from "@/features/evaluations/components/_shared/EvaluationStopwatch/EvaluationStopwatchChip";
import {
  ASSIGNMENT_STATUS_COLORS,
  describeAssignmentProgress,
  getAssignmentProgressStatus,
} from "@/features/events/subfeatures/live/pages/CurrentEventLiveEvaluationsPage/components/SessionEvaluationsCard/components/EvaluationListItem/EvaluationListItem.helpers";
import type { PresentationEvaluationItem } from "@/features/presentations/types/presentation.types";
import { OPEN_STATUSES, formatGrade } from "../../../../helpers/presentationEvaluation.helpers";
import styles from "./PresentationFormProgressItem.module.scss";

interface PresentationFormProgressItemProps {
  formTitle: string;
  rows: PresentationEvaluationItem[];
  // "Tempo por projeto" (só com a apresentação em andamento); null = sem cronômetro.
  timerMinutes: number | null;
  onView: (item: PresentationEvaluationItem) => void;
}

// Um formulário do projeto (o "vínculo" do live): ícone, avaliadores, X/Y enviadas, ícone do status agregado e, ao
// abrir, uma linha por avaliador com status e nota.
const PresentationFormProgressItem: React.FC<PresentationFormProgressItemProps> = ({ formTitle, rows, timerMinutes, onView }) => {
  const [expanded, setExpanded] = useState(false);
  const countOf = (status: PresentationEvaluationItem["status"]) => rows.filter((row) => row.status === status).length;
  const counts = {
    total: rows.length,
    completed: countOf("completed"),
    noGrade: countOf("no_show") + countOf("not_evaluated"),
    inProgress: countOf("in_progress"),
    overdue: countOf("overdue"),
  };
  const progressStatus = getAssignmentProgressStatus(counts, rows.find((row) => row.status !== "completed")?.status ?? "completed");
  const progress = describeAssignmentProgress(progressStatus, counts);
  const color = ASSIGNMENT_STATUS_COLORS[progressStatus];

  // Vínculo aberto que ninguém pegou: espera uma avaliação de qualquer participante.
  if (rows.length === 0) {
    return (
      <div className={styles.row}>
        <div className={styles.info}>
          <span className={styles.formIcon} aria-hidden="true">
            <TbFileDescription size={22} />
          </span>
          <div className={styles.formText}>
            <h3 className={styles.formName} title={formTitle}>
              {formTitle}
            </h3>
            <span className={styles.openText}>
              <LuDoorOpen size={13} /> Aberto — ninguém pegou para avaliar ainda
            </span>
          </div>
        </div>
        <EvaluationStatusPill status="available" label="Aberto" />
      </div>
    );
  }

  return (
    <div className={styles.row}>
      <div className={styles.info}>
        <span className={styles.formIcon} aria-hidden="true">
          <TbFileDescription size={22} />
        </span>
        <div className={styles.formText}>
          <h3 className={styles.formName} title={formTitle}>
            {formTitle}
          </h3>
          <div className={styles.evaluatorsInline}>
            <AvatarGroup
              members={rows.map((row) => ({ id: row.evaluator.id, name: row.evaluator.name, avatar: row.evaluator.avatar ?? undefined }))}
              size={24}
              maxVisible={3}
              hasLabel={false}
            />
            <button type="button" className={styles.toggle} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {counts.completed}/{counts.total} {counts.total === 1 ? "enviada" : "enviadas"}
              <LuChevronDown size={14} className={clsx(styles.chevron, expanded && styles.chevronOpen)} />
            </button>
          </div>
        </div>
      </div>

      <span
        className={styles.statusIcon}
        style={{ color: color.text, background: color.bg }}
        role="img"
        aria-label={progress.detail}
        title={progress.detail}
      >
        <progress.Icon size={15} aria-hidden="true" />
      </span>

      {expanded && (
        <ul className={styles.evaluatorList}>
          {rows.map((row) => {
            const grade = formatGrade(row.finalGrade);
            const viewable = row.status === "completed" || row.status === "in_progress";
            return (
              <li key={row.id} className={styles.evaluatorRow}>
                <AvatarWrap
                  src={row.evaluator.avatar ?? undefined}
                  alt={row.evaluator.name}
                  icon={FaUser}
                  variant="filled"
                  scheme="white"
                  shape="circle"
                  size={30}
                />
                <span className={styles.evaluatorName}>
                  {row.evaluator.name}
                  {row.isMine && " (você)"}
                  {row.evaluator.isExternal && <ExternalEvaluatorBadge />}
                </span>
                {grade && <span className={styles.grade}>{grade}</span>}
                <EvaluationStopwatchChip
                  timer={row.timer}
                  durationMinutes={timerMinutes}
                  finished={!OPEN_STATUSES.includes(row.status)}
                />
                <EvaluationStatusPill status={row.status} />
                {viewable && (
                  <Button
                    size="sm"
                    variant="ghost"
                    scheme="neutral"
                    iconOnly
                    leftIcon={LuEye}
                    aria-label={`Ver respostas de ${row.evaluator.name}`}
                    onClick={() => onView(row)}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default PresentationFormProgressItem;
