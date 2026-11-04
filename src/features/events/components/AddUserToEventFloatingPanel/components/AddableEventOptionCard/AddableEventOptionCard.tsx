import React from "react";
import clsx from "clsx";
import { FaRegCalendar } from "react-icons/fa6";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";
import type {
  AddableEventBlockedReason,
  AddableEventItem,
} from "@/features/events/types/event.addable.types";
import styles from "./AddableEventOptionCard.module.scss";

const BLOCKED_LABELS: Record<AddableEventBlockedReason, string> = {
  already_member: "Já é membro",
  pending_invite: "Convite pendente",
  pending_request: "Pediu para entrar",
};

interface AddableEventOptionCardProps {
  event: AddableEventItem;
  selected: boolean;
  onToggle: (event: AddableEventItem) => void;
}

const AddableEventOptionCard: React.FC<AddableEventOptionCardProps> = ({
  event,
  selected,
  onToggle,
}) => {
  const blocked = event.blockedReason !== null;
  const period = formatPeriodLabel(event.startDate, event.endDate);
  const handleToggle = () => {
    if (!blocked) onToggle(event);
  };

  return (
    <div
      className={clsx(
        styles.card,
        selected && styles.selected,
        blocked && styles.blocked,
      )}
      role="button"
      tabIndex={blocked ? -1 : 0}
      aria-pressed={selected}
      aria-disabled={blocked}
      onClick={handleToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggle();
        }
      }}
    >
      <div className={styles.thumb}>
        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.name}
            className={styles.thumbImage}
          />
        ) : (
          <FaRegCalendar size={16} />
        )}
      </div>

      <div className={styles.text}>
        <span className={styles.name} title={event.name}>
          {event.name}
        </span>
        <span className={styles.meta}>
          {period.main}
          {period.sub ? ` • ${period.sub}` : ""}
        </span>
      </div>

      <span
        className={clsx(
          styles.tag,
          blocked ? styles.tagBlocked : styles.tagMode,
        )}
      >
        {event.blockedReason
          ? BLOCKED_LABELS[event.blockedReason]
          : event.mode === "direct"
            ? "Adiciona direto"
            : "Envia convite"}
      </span>

      <div className={styles.check} onClick={(e) => e.stopPropagation()}>
        <DefaultCheckbox
          checked={selected}
          disabled={blocked}
          onChange={handleToggle}
          ariaLabel={
            selected ? `Desmarcar ${event.name}` : `Selecionar ${event.name}`
          }
          color={"#e03030"}
          size={20}
        />
      </div>
    </div>
  );
};

export default React.memo(AddableEventOptionCard);
