import React from "react";
import clsx from "clsx";
import { TbCheck, TbFlag } from "react-icons/tb";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import images from "@/shared/utils/ui/images/images";
import { DEFAULT_EVENT_TIMEZONE } from "@/features/events/helpers/formatEventSchedule.helper";
import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { EventJourneyStep } from "@/features/events/types/event.live.overview.types";
import styles from "./LiveEventJourneyCard.module.scss";

interface LiveEventJourneyCardProps {
  steps: EventJourneyStep[];
  status: EventStatus;
}

// Dia no fuso do EVENTO (não no do navegador) — perto da meia-noite os dois divergem.
const formatStepDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        timeZone: DEFAULT_EVENT_TIMEZONE,
      })
    : "—";

const NOTE_BY_STATUS: Partial<Record<EventStatus, { title: string; text: string }>> = {
  in_progress: {
    title: "O evento está em andamento.",
    text: "Acompanhe o progresso das atividades e mantenha-se atualizado sobre as próximas etapas.",
  },
  completed: {
    title: "O evento foi encerrado.",
    text: "Todas as sessões foram finalizadas. Consulte os relatórios para ver os resultados.",
  },
};

const LiveEventJourneyCard: React.FC<LiveEventJourneyCardProps> = ({ steps, status }) => {
  const note = NOTE_BY_STATUS[status];

  return (
    <PageSectionCard title="Jornada do Evento" icon={TbFlag} iconSize={18} className={styles.card}>
      <ol className={styles.steps}>
        {steps.map((step, index) => {
          const reached = step.state !== "upcoming";
          const nextReached = steps[index + 1] ? steps[index + 1].state !== "upcoming" : false;

          return (
            <li key={step.key} className={clsx(styles.step, styles[`state-${step.state}`])}>
              <div className={styles.track}>
                <span className={clsx(styles.line, index === 0 && styles.lineHidden, reached && styles.lineDone)} />
                <span className={styles.node} aria-hidden="true">
                  {step.state === "done" ? <TbCheck size={16} strokeWidth={3} /> : <span className={styles.nodeDot} />}
                </span>
                <span
                  className={clsx(
                    styles.line,
                    index === steps.length - 1 && styles.lineHidden,
                    nextReached && styles.lineDone,
                  )}
                />
              </div>
              <span className={styles.label}>{step.label}</span>
              <span className={styles.date}>{formatStepDate(step.date)}</span>
            </li>
          );
        })}
      </ol>

      {note && (
        <div className={styles.note}>
          <img
            src={images.home_images.illustrations.home_events_seahorse}
            alt=""
            aria-hidden="true"
            className={styles.mascot}
          />
          <div className={styles.noteText}>
            <p className={styles.noteTitle}>{note.title}</p>
            <p className={styles.noteBody}>{note.text}</p>
          </div>
        </div>
      )}
    </PageSectionCard>
  );
};

export default LiveEventJourneyCard;
