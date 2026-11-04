import React from "react";
import { TbArrowRight, TbChecklist } from "react-icons/tb";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink/ButtonLink";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import LiveHeaderPopoverShell from "../LiveHeaderPopoverShell/LiveHeaderPopoverShell";
import LiveHeaderMetricBar from "../LiveHeaderMetricBar/LiveHeaderMetricBar";
import styles from "./LiveHeaderProgressPopover.module.scss";

interface LiveHeaderProgressPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  event: EventLiveData;
}

const percent = (part: number, total: number) => (total > 0 ? Math.min(100, Math.round((part / total) * 100)) : 0);

const plural = (count: number, singular: string, pluralForm: string) =>
  `${count} ${count === 1 ? singular : pluralForm}`;

// Detalhamento do progresso do evento: projetos finalizados, avaliações
// feitas, o que ainda falta pra terminar tudo e a quebra por situação.
const LiveHeaderProgressPopover: React.FC<LiveHeaderProgressPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  event,
}) => {
  const { completedCount, totalScheduledEvaluations, evaluatedProjectCount, inProgressCount, pendingCount, overdueCount, noShowCount } =
    event.dashboard;

  const remainingEvaluations = Math.max(0, totalScheduledEvaluations - completedCount);
  const remainingProjects = Math.max(0, event.projectCount - evaluatedProjectCount);
  const isEverythingDone = totalScheduledEvaluations > 0 && remainingEvaluations === 0;

  const breakdown = [
    { label: "Em andamento", value: inProgressCount },
    { label: "Pendentes", value: pendingCount },
    ...(overdueCount > 0 ? [{ label: "Atrasadas", value: overdueCount }] : []),
    { label: "Ausências", value: noShowCount },
  ];

  return (
    <LiveHeaderPopoverShell
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      icon={TbChecklist}
      eyebrow="Progresso do evento"
      title={`${percent(completedCount, totalScheduledEvaluations)}% concluído`}
      footer={
        <ButtonLink
          to={buildCurrentEventLivePath("EVALUATIONS", event.id)}
          scheme="primary"
          variant="outline"
          size="sm"
          rightIcon={TbArrowRight}
          width="100%"
        >
          Ver Avaliações
        </ButtonLink>
      }
    >
      <div className={styles.metrics}>
        <LiveHeaderMetricBar label="Avaliações concluídas" done={completedCount} total={totalScheduledEvaluations} />
        <LiveHeaderMetricBar label="Projetos avaliados" done={evaluatedProjectCount} total={event.projectCount} />
      </div>

      <div className={isEverythingDone ? styles.doneBox : styles.remaining}>
        {isEverythingDone ? (
          "Todas as avaliações previstas foram concluídas."
        ) : (
          <>
            Faltam <strong>{plural(remainingEvaluations, "avaliação", "avaliações")}</strong> em{" "}
            <strong>{plural(remainingProjects, "projeto", "projetos")}</strong> para concluir tudo.
          </>
        )}
      </div>

      <ul className={styles.breakdown}>
        {breakdown.map((item) => (
          <li key={item.label} className={styles.breakdownItem}>
            <span className={styles.breakdownValue}>{item.value}</span>
            <span className={styles.breakdownLabel}>{item.label}</span>
          </li>
        ))}
      </ul>
    </LiveHeaderPopoverShell>
  );
};

export default LiveHeaderProgressPopover;
