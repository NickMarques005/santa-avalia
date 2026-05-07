// src/shared/components/badge/EventStatusBadge.tsx
import React from "react";
import clsx from "clsx";
import styles from "./EventStatusBadge.module.scss";
import { EventStatus } from "@/shared/types/features/event/event.structure.types";
import { CompleteEventStatusConfig, EventStatusBadgeProps } from "./types";
import { LuClock } from "react-icons/lu";
import { FaPlay } from "react-icons/fa6";
import { MdCheckCircle } from "react-icons/md";
import { TbCancel, TbEdit } from "react-icons/tb";

const STATUS_MAP: Record<EventStatus, CompleteEventStatusConfig> = {
  upcoming: {
    label: "Este Evento está Agendado.",
    icon: LuClock,
    variant: "upcoming",
    color: "#c31432",
  },
  in_progress: {
    label: "Este Evento está em andamento.",
    icon: FaPlay,
    variant: "inProgress",
    color: "#d97706",
  },
  completed: {
    label: "Este Evento já foi concluído.",
    icon: MdCheckCircle,
    variant: "completed",
    color: "#16a34a",
  },
  cancelled: {
    label: "Oops! Parece que este evento foi cancelado.",
    icon: TbCancel,
    variant: "cancelled",
    color: "#7f1d1d",
  },
  draft: {
    label: "No momento, este evento está em desenvolvimento.",
    icon: TbEdit,
    variant: "draft",
    color: "#64748b",
  },
};

const STATUS_PHRASES: Record<EventStatus, string> = {
  upcoming:
    "O evento está programado para iniciar em breve. Preparativos em andamento para receber os participantes.",
  in_progress:
    "O evento está acontecendo agora. Acompanhe as atividades e submissões em tempo real.",
  completed:
    "O evento foi finalizado com sucesso. Revise os resultados e exporte relatórios quando necessário.",
  cancelled:
    "Este evento foi cancelado e não ocorrerá. Certifique-se de que todos os participantes foram notificados.",
  draft:
    "Este evento ainda está em elaboração. Complete as informações e publique quando estiver pronto.",
};

const EventStatusBadge: React.FC<EventStatusBadgeProps> = ({
  status,
  className,
  fullWidth = true,
}) => {
  const info = STATUS_MAP[status] ?? STATUS_MAP.draft;
  const phrase = STATUS_PHRASES[status];
  return (
    <div
      className={clsx(styles.badge, className, {
        [styles.fullWidth]: fullWidth,
      })}
      role="status"
      aria-label={`Estado do evento: ${info.label}. ${phrase}`}
      style={
        fullWidth
          ? {
              width: "100%",
            }
          : undefined
      }
    >
      <div
        className={clsx(styles.iconContainer, styles[info.variant])}
        style={{
          color: info.color,
        }}
      >
        {info.icon && <info.icon size={20} color={"currentColor"} />}
      </div>

      <div className={styles.content}>
        <span
          className={styles.statusLabel}
          style={{
            color: info.color,
          }}
        >
          {info.label}
        </span>
        <span className={styles.statusPhrase}>{phrase}</span>
      </div>
    </div>
  );
};

export default EventStatusBadge;
