import React from "react";
import styles from "./EditStatusSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import DefaultCountdownBanner from "@/shared/components/feedback/banner/DefaultCountdownBanner";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import useCountdown from "@/shared/hooks/time/countdown/useCountdown";
import images from "@/shared/utils/ui/images/images";
import { resolveStatusBanner } from "./helpers/resolveStatusBanner";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { AcademicEvent } from "@/features/events/types/event.types";
import {
  EventStatus,
  EventVisibility,
} from "@/features/events/types/event.structure.types";
import {
  MdOutlineDonutLarge,
  MdEditSquare,
  MdLock,
  MdPublic,
  MdSchedule,
  MdWarning,
} from "react-icons/md";
import { FaFlag, FaStar } from "react-icons/fa6";
import { LuArchive } from "react-icons/lu";

interface EditStatusSectionProps {
  currentEvent: AcademicEvent;
}

type StatusConfig = { label: string; color: string };

// Rótulo vem de eventStatusDisplay (fonte única); aqui só a cor do card
const STATUS_COLOR: Record<EventStatus, string> = {
  upcoming: "#c31432",
  in_progress: "#d97706",
  closed: "#7c5cf0",
  completed: "#16a34a",
  cancelled: "#7f1d1d",
  draft: "#64748b",
};

// Mesmo laranja do EventStatusBadge — arquivado é ortogonal ao
// EventStatus, mas sobrescreve o Card 2 enquanto ativo (mais relevante de
// comunicar que o status "congelado" por baixo).
const ARCHIVED_STATUS_CONFIG: StatusConfig = { label: "Arquivado", color: "#c2410c" };

const VISIBILITY_CONFIG: Record<
  EventVisibility,
  { label: string; icon: React.ElementType; description: string }
> = {
  public: {
    label: "Público",
    icon: MdPublic,
    description: "Visível para todos",
  },
  internal: {
    label: "Interno",
    icon: MdPublic,
    description: "Vísivel para todos que forem autenticados."
  },
  private: {
    label: "Privado",
    icon: MdLock,
    description: "Apenas membros convidados",
  },
  unlisted: {
    label: "Não listado",
    icon: MdSchedule,
    description: "Acessível via link",
  },
};

const EditStatusSection: React.FC<EditStatusSectionProps> = ({
  currentEvent,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const cardIconSize = isMobileLargeDown ? 16 : 20;
  // Recalcula a cada tick do contador (1s), então o banner troca de estado sozinho
  // quando o alvo é atingido.
  const banner = resolveStatusBanner(currentEvent, Date.now());
  const countdown = useCountdown(banner?.countdownTarget ?? null);
  const isPublished = !!currentEvent?.isPublished;
  const statusKey = (currentEvent?.status ??
    (isPublished ? "upcoming" : "draft")) as EventStatus;
  const visibilityKey = (currentEvent?.settings?.visibility ??
    "private") as EventVisibility;
  const isArchived = !!currentEvent?.isArchived;
  const isCancelled = statusKey === "cancelled";
  const statusInfo = isArchived
    ? ARCHIVED_STATUS_CONFIG
    : {
        label: getEventStatusDisplay(statusKey).label,
        color: STATUS_COLOR[statusKey] ?? STATUS_COLOR.draft,
      };
  const visibilityInfo =
    VISIBILITY_CONFIG[visibilityKey] ?? VISIBILITY_CONFIG.private;
  const VisibilityIcon = visibilityInfo.icon;

  const lastPublishedText = isPublished
    ? currentEvent.publishedAt
      ? formatDateCompactLabel(currentEvent.publishedAt)
      : "Data não informada"
    : "Ainda não publicado";

  const lastPublishedSub = isPublished
    ? "Este evento está publicado"
    : "Este evento nunca foi publicado";

  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Status & Publicação"
        groupIcon={MdOutlineDonutLarge}
        groupIconSize={20}
        hasDivider={false}
      >
        <div className={styles.grid}>
          {/* Card 1 — Publicação */}
          <div className={styles.card}>
            <div className={styles.cardIconBox}>
              {isPublished ? (
                <FaFlag size={cardIconSize} color="currentColor" />
              ) : (
                <MdEditSquare size={cardIconSize} color="currentColor" />
              )}
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardLabel}>Publicação</span>
              <span
                className={styles.cardValue}
                style={{ color: isPublished ? "#c31432" : "#b75a69" }}
              >
                {isPublished ? "Publicado" : "Rascunho"}
              </span>
              <span className={styles.cardSub}>
                {isPublished
                  ? "Evento visível ao público"
                  : "Aguardando publicação"}
              </span>
            </div>
          </div>

          {/* Card 2 — Status do Evento */}
          <div className={styles.card}>
            <div className={styles.cardIconBox}>
              {isArchived ? (
                <LuArchive size={cardIconSize} color="currentColor" />
              ) : (
                <FaStar size={cardIconSize} color="currentColor" />
              )}
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardLabel}>Status do Evento</span>
              <span
                className={styles.cardValue}
                style={{ color: statusInfo.color }}
              >
                {statusInfo.label}
              </span>
              {isArchived && (
                <span className={styles.cardSub}>Somente leitura</span>
              )}
            </div>
          </div>

          {/* Card 3 — Visibilidade */}
          <div className={styles.card}>
            <div className={styles.cardIconBox}>
              <VisibilityIcon size={cardIconSize} color="currentColor" />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardLabel}>Visibilidade</span>
              <span className={styles.cardValue} style={{ color: "#374151" }}>
                {visibilityInfo.label}
              </span>
              <span className={styles.cardSub}>
                {visibilityInfo.description}
              </span>
            </div>
          </div>

          {/* Card 4 — Última Publicação */}
          <div className={styles.card}>
            <div className={styles.cardIconBox}>
              <MdSchedule size={cardIconSize} color="currentColor" />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardLabel}>Última Publicação</span>
              <span className={styles.cardValue} style={{ color: "#374151" }}>
                {lastPublishedText}
              </span>
              <span className={styles.cardSub}>{lastPublishedSub}</span>
            </div>
          </div>
        </div>

        {/* Banner de cancelamento */}
        {isCancelled && (
          <div className={styles.alertBanner} role="alert">
            <MdWarning size={20} color="#c31432" className={styles.alertIcon} />
            <div className={styles.alertText}>
              <strong>Este evento foi cancelado.</strong>
              <span>
                Todos os participantes foram notificados sobre o cancelamento.
                Recomendamos manter as informações do evento disponíveis como
                referência histórica. Se necessário, você pode reativá-lo ou
                duplicá-lo para uma nova edição futura.
              </span>
            </div>
          </div>
        )}

        {banner && (
          <DefaultCountdownBanner
            tone={banner.tone}
            icon={banner.icon}
            eyebrow={banner.eyebrow}
            title={banner.title}
            description={banner.description}
            countdown={banner.countdownTarget !== null ? countdown : null}
            illustrationSrc={
              images.event_images.illustrations
                .live_event_countdown_banner_illustration
            }
          />
        )}
      </ContentSection>
    </div>
  );
};

export default EditStatusSection;
