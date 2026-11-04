import React from "react";
import clsx from "clsx";
import styles from "./EventStatusBadge.module.scss";
import { EventStatus } from "@/features/events/types/event.structure.types";
import { EventStatusBadgeProps, CompleteEventStatusConfig } from "./types";
import { LuClock, LuArchive, LuFlag } from "react-icons/lu";
import { FaPlay } from "react-icons/fa6";
import { MdCheckCircle } from "react-icons/md";
import { TbCancel, TbEdit } from "react-icons/tb";

const STATUS_MAP: Record<EventStatus, CompleteEventStatusConfig> = {
  upcoming: {
    label: "Este evento está agendado.",
    icon: LuClock,
    variant: "upcoming",
    color: "#9b0f26",
  },
  in_progress: {
    label: "Este evento está em andamento.",
    icon: FaPlay,
    variant: "inProgress",
    color: "#92400e",
  },
  closed: {
    label: "Este evento foi encerrado.",
    icon: LuFlag,
    variant: "closed",
    color: "#4c2fb3",
  },
  completed: {
    label: "Este evento já foi concluído.",
    icon: MdCheckCircle,
    variant: "completed",
    color: "#14532d",
  },
  cancelled: {
    label: "Oops! Este evento foi cancelado.",
    icon: TbCancel,
    variant: "cancelled",
    color: "#7f1d1d",
  },
  draft: {
    label: "No momento, este evento está em desenvolvimento.",
    icon: TbEdit,
    variant: "draft",
    color: "#334155",
  },
};

const ARCHIVED_CONFIG: CompleteEventStatusConfig = {
  label: "Este evento está arquivado.",
  icon: LuArchive,
  variant: "archived",
  color: "#9a3412",
};

const ARCHIVED_PHRASE =
  "O evento está somente leitura e fora das listagens ativas. Desarquive para retomar a edição normal.";

const STATUS_PHRASES: Record<EventStatus, string> = {
  upcoming:
    "O evento está programado para iniciar em breve. Preparativos em andamento para receber os participantes.",
  in_progress:
    "O evento está acontecendo agora. Acompanhe as atividades e submissões em tempo real.",
  closed:
    "O evento terminou. Revise os resultados, publique-os e gere os relatórios para concluir todas as tarefas do evento.",
  completed:
    "O evento foi concluído: todas as tarefas principais foram cumpridas. Os resultados ficam disponíveis para consulta.",
  cancelled:
    "Este evento foi cancelado e não ocorrerá. Certifique-se de que todos os participantes foram notificados.",
  draft:
    "Este evento ainda está em elaboração. Complete as informações e publique quando estiver pronto.",
};

// Estados que recebem shimmer no card
const SHIMMER_STATES: EventStatus[] = ["upcoming", "completed", "draft"];

const EventStatusBadge: React.FC<EventStatusBadgeProps> = ({
  status,
  isArchived = false,
  className,
  fullWidth = true,
}) => {
  const info = isArchived ? ARCHIVED_CONFIG : (STATUS_MAP[status] ?? STATUS_MAP.draft);
  const phrase = isArchived ? ARCHIVED_PHRASE : STATUS_PHRASES[status];
  // arquivado é um estado "dormente" — sem shimmer/animação, diferente dos
  // outros (que pulsam/balançam pra passar a sensação de evento ativo).
  const hasShimmer = !isArchived && SHIMMER_STATES.includes(status);

  return (
    <div
      className={clsx(
        styles.badge,
        styles[info.variant],
        hasShimmer && styles.shimmer,
        fullWidth && styles.fullWidth,
        className,
      )}
      role="status"
      aria-label={`Estado do evento: ${info.label}. ${phrase}`}
    >
      {/* Ícone com gradiente — animação específica por estado via CSS */}
      <div className={clsx(styles.iconWrap, styles[`icon-${info.variant}`])}>
        {/* Live dot apenas para in_progress (nunca junto do arquivado) */}
        {!isArchived && status === "in_progress" && (
          <span className={styles.liveDot} aria-hidden="true" />
        )}
        {info.icon && <info.icon size={20} color="#fff" />}
      </div>

      <div className={styles.content}>
        <span className={styles.statusLabel}>{info.label}</span>
        <span className={styles.statusPhrase}>{phrase}</span>
      </div>
    </div>
  );
};

export default EventStatusBadge;
