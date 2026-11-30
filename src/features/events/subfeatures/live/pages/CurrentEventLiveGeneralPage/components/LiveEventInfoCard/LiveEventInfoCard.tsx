import React from "react";
import clsx from "clsx";
import { TbFileText, TbFlagCheck, TbPlayerPlay } from "react-icons/tb";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { getScheduledEndAt, isEventEndExtended } from "@/features/events/helpers/getScheduledEndAt.helper";
import {
  DEFAULT_EVENT_TIMEZONE,
  formatEventScheduleDateTime,
  getEventTimezoneLabel,
} from "@/features/events/helpers/formatEventSchedule.helper";
import LiveEventDisciplinePills from "../LiveEventDisciplinePills/LiveEventDisciplinePills";
import LiveEventProjectsSlider from "../LiveEventProjectsSlider/LiveEventProjectsSlider";
import styles from "./LiveEventInfoCard.module.scss";

interface LiveEventInfoCardProps {
  event: EventLiveData;
}

const LiveEventInfoCard: React.FC<LiveEventInfoCardProps> = ({ event }) => {
  // Horários sempre no fuso do EVENTO (não no do navegador) — é nele que o agendador inicia e encerra. Só quem
  // gerencia recebe o fuso na casca (`lifecycle.timezone`); para os demais vale o padrão do backend.
  const timezone = event.lifecycle?.timezone ?? DEFAULT_EVENT_TIMEZONE;
  const scheduledEndAt = getScheduledEndAt(event);
  const disciplines = event.resources?.disciplines;
  const projects = event.resources?.projects;

  return (
    <PageSectionCard title="Informações do Evento" icon={TbFileText} iconSize={18} className={styles.card}>
      <div className={styles.grid}>
        <div className={styles.item}>
          <span className={styles.label}>Nome do Evento</span>
          <span className={styles.value}>{event.name}</span>
        </div>

        {event.description && (
          <div className={styles.item}>
            <span className={styles.label}>Descrição</span>
            <p className={styles.description} tabIndex={0}>
              {event.description}
            </p>
          </div>
        )}

        {(event.effectiveStartAt || scheduledEndAt) && (
          <div className={styles.schedule}>
            <div className={styles.dates}>
              {event.effectiveStartAt && (
                <div className={styles.dateCard}>
                  <span className={clsx(styles.dateIcon, styles.dateIconStart)} aria-hidden="true">
                    <TbPlayerPlay size={18} />
                  </span>
                  <div className={styles.dateText}>
                    <span className={styles.dateLabel}>Início</span>
                    <span className={styles.dateValue}>
                      {formatEventScheduleDateTime(event.effectiveStartAt, timezone)}
                    </span>
                  </div>
                </div>
              )}

              {scheduledEndAt && (
                <div className={styles.dateCard}>
                  <span className={clsx(styles.dateIcon, styles.dateIconEnd)} aria-hidden="true">
                    <TbFlagCheck size={18} />
                  </span>
                  <div className={styles.dateText}>
                    <span className={styles.dateLabel}>
                      {isEventEndExtended(event) ? "Término (prorrogado)" : "Término previsto"}
                    </span>
                    <span className={styles.dateValue}>{formatEventScheduleDateTime(scheduledEndAt, timezone)}</span>
                  </div>
                </div>
              )}
            </div>
            <span className={styles.timezoneNote}>Horários em {getEventTimezoneLabel(timezone)}.</span>
          </div>
        )}

        {disciplines && disciplines.total > 0 && (
          <div className={styles.item}>
            <span className={styles.label}>Disciplinas</span>
            <LiveEventDisciplinePills disciplines={disciplines.items} total={disciplines.total} />
          </div>
        )}

        {projects && projects.total > 0 && (
          <div className={styles.item}>
            <span className={styles.label}>Projetos</span>
            <LiveEventProjectsSlider eventId={event.id} projects={projects.items} total={projects.total} />
          </div>
        )}
      </div>
    </PageSectionCard>
  );
};

export default LiveEventInfoCard;
