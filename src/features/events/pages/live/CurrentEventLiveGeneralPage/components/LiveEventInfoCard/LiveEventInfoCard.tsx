import React from "react";
import { TbInfoCircle } from "react-icons/tb";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { getScheduledEndAt, isEventEndExtended } from "@/features/events/helpers/getScheduledEndAt.helper";
import {
  DEFAULT_EVENT_TIMEZONE,
  formatEventScheduleDateTime,
  getEventTimezoneLabel,
} from "@/features/events/helpers/formatEventSchedule.helper";
import styles from "./LiveEventInfoCard.module.scss";

interface LiveEventInfoCardProps {
  event: EventLiveData;
}

const LiveEventInfoCard: React.FC<LiveEventInfoCardProps> = ({ event }) => {
  // Horários sempre no fuso do EVENTO (não no do navegador) — é nele que o agendador inicia e encerra. Só quem
  // gerencia recebe o fuso na casca (`lifecycle.timezone`); para os demais vale o padrão do backend.
  const timezone = event.lifecycle?.timezone ?? DEFAULT_EVENT_TIMEZONE;
  const scheduledEndAt = getScheduledEndAt(event);

  return (
    <PageSectionCard title="Informações do Evento" icon={TbInfoCircle} iconSize={18} className={styles.card}>
      <div className={styles.grid}>
        <div className={styles.item}>
          <span className={styles.label}>Nome do Evento</span>
          <span className={styles.value}>{event.name}</span>
        </div>

        {event.description && (
          <div className={styles.item}>
            <span className={styles.label}>Descrição</span>
            <span className={styles.longValue}>{event.description}</span>
          </div>
        )}

        <div className={styles.row}>
          {event.effectiveStartAt && (
            <div className={styles.item}>
              <span className={styles.label}>Início</span>
              <span className={styles.value}>{formatEventScheduleDateTime(event.effectiveStartAt, timezone)}</span>
            </div>
          )}

          {scheduledEndAt && (
            <div className={styles.item}>
              <span className={styles.label}>
                {isEventEndExtended(event) ? "Término (prorrogado)" : "Término previsto"}
              </span>
              <span className={styles.value}>{formatEventScheduleDateTime(scheduledEndAt, timezone)}</span>
            </div>
          )}
        </div>

        {(event.effectiveStartAt || scheduledEndAt) && (
          <span className={styles.timezoneNote}>Horários em {getEventTimezoneLabel(timezone)}.</span>
        )}

        {event.location?.name && (
          <div className={styles.item}>
            <span className={styles.label}>Local</span>
            <span className={styles.value}>{event.location.name}</span>
            {event.location.address && <span className={styles.address}>{event.location.address}</span>}
          </div>
        )}
      </div>
    </PageSectionCard>
  );
};

export default LiveEventInfoCard;
