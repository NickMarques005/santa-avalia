import React from "react";
import clsx from "clsx";
import { LuClock, LuTriangleAlert } from "react-icons/lu";
import styles from "./JourneyProgress.module.scss";
import { JourneyProgressProps } from "./types";
import ProgressRing from "../ProgressRing";
import { formatUpdatedAtLabel } from "@/shared/utils/date/formatDate";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";

// Coluna do progresso: anel com % + "X de Y tarefas", chip de status e "atualizado há…".
const JourneyProgress: React.FC<JourneyProgressProps> = ({
  progress,
  completedTasks,
  totalTasks,
  pendingTaskLabels,
  status,
  updatedAt,
}) => {
  const { label, tone, icon: StatusIcon } = getEventStatusDisplay(status);
  // Evento encerrado com tarefas em aberto (ex.: relatório não gerado): deixa explícito que o fluxo
  // ainda não fechou (só vira "Concluído" aos 100%), em vez de só mostrar um percentual abaixo de 100%.
  const hasPendingAfterClose = status === "closed" && pendingTaskLabels.length > 0;
  const updatedLabel = formatUpdatedAtLabel({ isoString: updatedAt });

  return (
    <div className={styles.progress}>
      <ProgressRing value={progress ?? 0} ariaLabel="Progresso do evento">
        <span className={styles.percent}>{progress === null ? "—" : `${progress}%`}</span>
        {progress !== null && (
          <span className={styles.tasks}>
            {completedTasks} de {totalTasks} tarefas
          </span>
        )}
      </ProgressRing>

      <span className={clsx(styles.statusChip, styles[`tone-${tone}`])}>
        <StatusIcon size={13} aria-hidden="true" />
        {label}
      </span>

      {hasPendingAfterClose && (
        <div className={styles.pending} role="status">
          <LuTriangleAlert size={14} aria-hidden="true" />
          <span>
            Evento concluído, mas ainda falta: <strong>{pendingTaskLabels.join(", ")}</strong>
          </span>
        </div>
      )}

      {updatedLabel && (
        <span className={styles.updated}>
          <LuClock size={12} aria-hidden="true" />
          {updatedLabel}
        </span>
      )}
    </div>
  );
};

export default JourneyProgress;
