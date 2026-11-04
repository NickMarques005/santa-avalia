import React from "react";
import clsx from "clsx";
import { LuCalendarDays } from "react-icons/lu";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import type { MyEventItem } from "@/features/events/types/event.item.types";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import styles from "./CreateReportEventRow.module.scss";

interface CreateReportEventRowProps {
  event: MyEventItem;
  onClick?: () => void;
  // Ação à direita (ex.: "Alterar" no resumo do passo 0).
  trailing?: React.ReactNode;
}

const pluralize = (count: number, singular: string, plural: string) =>
  `${count} ${count === 1 ? singular : plural}`;

// Rótulo/ícone vêm de eventStatusDisplay; aqui só se escolhe a cor do formato "pill".
const buildPeriod = ({ startDate, endDate }: MyEventItem) =>
  [startDate, endDate].filter(Boolean).map((iso) => formatDateBR(iso)).join(" a ");

const CreateReportEventRow: React.FC<CreateReportEventRowProps> = ({ event, onClick, trailing }) => {
  const status = getEventStatusDisplay(event.status);
  const meta = [
    buildPeriod(event),
    pluralize(event.projectCount, "projeto", "projetos"),
    pluralize(event.memberCount, "membro", "membros"),
  ]
    .filter(Boolean)
    .join(" · ");

  const content = (
    <>
      <span className={styles.thumb}>
        {event.imageUrl ? <img src={event.imageUrl} alt="" /> : <LuCalendarDays size={20} />}
      </span>
      <span className={styles.info}>
        <span className={styles.nameRow}>
          <span className={styles.name} title={event.name}>
            {event.name}
          </span>
          <EventResourceStatusBadge
            label={status.label}
            icon={status.icon}
            variant={event.status === "completed" ? "success" : "purple"}
          />
        </span>
        <span className={styles.meta}>{meta}</span>
      </span>
    </>
  );

  return (
    <div className={clsx(styles.row, onClick && styles.clickable)}>
      {onClick ? (
        <button type="button" className={styles.main} onClick={onClick}>
          {content}
        </button>
      ) : (
        <div className={styles.main}>{content}</div>
      )}
      {trailing}
    </div>
  );
};

export default CreateReportEventRow;
