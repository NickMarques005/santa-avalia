import React from "react";
import { TbInfoCircle } from "react-icons/tb";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { getScheduledEndAt, isEventEndExtended } from "@/features/events/helpers/getScheduledEndAt.helper";
import styles from "./LiveEventInfoCard.module.scss";

interface LiveEventInfoCardProps {
  event: EventLiveData;
}

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const LiveEventInfoCard: React.FC<LiveEventInfoCardProps> = ({ event }) => (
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
            <span className={styles.value}>{formatDateTime(event.effectiveStartAt)}</span>
          </div>
        )}

        {getScheduledEndAt(event) && (
          <div className={styles.item}>
            <span className={styles.label}>
              {isEventEndExtended(event) ? "Término (prorrogado)" : "Término previsto"}
            </span>
            <span className={styles.value}>{formatDateTime(getScheduledEndAt(event)!)}</span>
          </div>
        )}
      </div>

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

export default LiveEventInfoCard;
