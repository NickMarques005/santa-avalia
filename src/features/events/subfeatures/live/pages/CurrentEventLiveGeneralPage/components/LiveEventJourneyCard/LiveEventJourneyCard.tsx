import React from "react";
import clsx from "clsx";
import { TbCheck, TbFlag } from "react-icons/tb";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import images from "@/shared/utils/ui/images/images";
import { DEFAULT_EVENT_TIMEZONE } from "@/features/events/helpers/formatEventSchedule.helper";
import useNow from "@/shared/hooks/time/now/useNow";
import { resolveJourneyMoment, type JourneyMoment } from "@/features/events/subfeatures/live/helpers/journeyMoment";
import { buildEventJourney } from "@/features/events/subfeatures/live/helpers/buildEventJourney";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import LiveEventJourneyNote from "../LiveEventJourneyNote/LiveEventJourneyNote";
import styles from "./LiveEventJourneyCard.module.scss";

interface LiveEventJourneyCardProps {
  event: EventLiveData;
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


const RUNNING_ILLUSTRATION = images.event_images.illustrations.live_event_journey_section_illustration;
const ILLUSTRATION_BY_MOMENT: Record<JourneyMoment, string | null> = {
  running: RUNNING_ILLUSTRATION,
  idle: RUNNING_ILLUSTRATION,
  extended: RUNNING_ILLUSTRATION,
};

const LiveEventJourneyCard: React.FC<LiveEventJourneyCardProps> = ({ event }) => {
  const steps = buildEventJourney(event);
  const moment = resolveJourneyMoment(event, new Date(useNow()));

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

      {event.status === "in_progress" && (
        <LiveEventJourneyNote event={event} moment={moment} illustration={ILLUSTRATION_BY_MOMENT[moment]} />
      )}
    </PageSectionCard>
  );
};

export default LiveEventJourneyCard;
