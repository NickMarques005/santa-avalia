import React from "react";
import {
  formatEventScheduleDateTime,
  getEventTimezoneLabel,
} from "@/features/events/helpers/formatEventSchedule.helper";
import styles from "./EventPublishConfirmContent.module.scss";
import { EventPublishConfirmContentProps } from "./types";

// Corpo do diálogo "Publicar evento?" — mostra QUANDO o evento inicia/encerra (no fuso do evento) e
// o que muda ao publicar, para o organizador confirmar sabendo as consequências. Renderizado como
// `description` do ConfirmationFloatingPanel (via useConfirmAction).
const EventPublishConfirmContent: React.FC<EventPublishConfirmContentProps> = ({
  schedule,
  timezone,
  warnings,
}) => {
  const tzLabel = getEventTimezoneLabel(timezone);

  return (
    <div className={styles.root}>
      {schedule ? (
        <p className={styles.schedule}>
          {schedule.startsImmediately ? (
            <>
              O horário de início <strong>já passou</strong>: o evento começa{" "}
              <strong>assim que for publicado</strong> e encerra automaticamente em{" "}
              <strong>{formatEventScheduleDateTime(schedule.scheduledEndAt, timezone)}</strong> ({tzLabel}).
            </>
          ) : (
            <>
              O evento <strong>iniciará em {formatEventScheduleDateTime(schedule.scheduledStartAt, timezone)}</strong>{" "}
              ({tzLabel}) e encerra automaticamente em{" "}
              <strong>{formatEventScheduleDateTime(schedule.scheduledEndAt, timezone)}</strong>.
            </>
          )}
        </p>
      ) : (
        <p className={styles.schedule}>O evento fica visível e é agendado pelo período configurado.</p>
      )}

      <ul className={styles.list}>
        <li>Início e encerramento passam a ser automáticos, no horário acima.</li>
        <li>O período e o modo de sessões do evento ficam travados (despublique para alterar).</li>
        <li>Os demais membros do evento são notificados.</li>
        <li>Você pode despublicar enquanto não houver avaliações em andamento ou concluídas.</li>
      </ul>

      {warnings.length > 0 && (
        <div className={styles.warnings}>
          <span className={styles.warningsTitle}>Recomendações (não bloqueiam)</span>
          <ul className={styles.warningsList}>
            {warnings.map((warning) => (
              <li key={warning.code}>{warning.message}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default EventPublishConfirmContent;
