import React from "react";
import clsx from "clsx";
import { FaPersonChalkboard } from "react-icons/fa6";
import { LuCalendarDays, LuClock, LuFolder, LuUsers } from "react-icons/lu";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getPresentationStatusDisplay } from "@/features/presentations/helpers/presentationStatusDisplay";
import type { CompactPresentation } from "@/features/presentations/types/presentation.types";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { formatDateBR, formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./PresentationCard.module.scss";

interface PresentationCardProps {
  presentation: CompactPresentation;
  onClick: () => void;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const PresentationCard: React.FC<PresentationCardProps> = ({ presentation, onClick }) => {
  const { user } = useUser();
  const status = getPresentationStatusDisplay(presentation);
  const { startDate, endDate } = presentation.period ?? {};
  const imageUrl = presentation.image?.url;
  const isCreator = !!user && user.id === presentation.creatorId;

  const periodLabel = startDate
    ? endDate && formatDateBR(endDate) !== formatDateBR(startDate)
      ? `${formatDateBR(startDate)} – ${formatDateBR(endDate)}`
      : formatDateBR(startDate)
    : null;

  return (
    <div
      className={styles.card}
      onClick={onClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onClick())}
      role="button"
      tabIndex={0}
    >
      <div className={styles.coverWrap}>
        {/* Avatar quadrado: fundo desfocado da própria imagem + avatar no centro (esticar cortaria). */}
        <div className={clsx(styles.cover, !imageUrl && styles.coverFallback)}>
          {imageUrl ? (
            <>
              <img src={imageUrl} alt="" aria-hidden="true" className={styles.coverBackdrop} />
              <AvatarWrap
                src={imageUrl}
                alt={presentation.name}
                icon={FaPersonChalkboard}
                shape="rounded"
                size={84}
                className={styles.coverAvatar}
              />
            </>
          ) : (
            <FaPersonChalkboard size={32} />
          )}
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <div className={styles.badges}>
            <EventResourceStatusBadge label={status.label} icon={status.icon} variant={status.variant} />
            <span className={styles.tagBadge}>{isCreator ? "Organizador" : "Participante"}</span>
          </div>

          <h3 className={styles.title} title={presentation.name}>
            {presentation.name}
          </h3>
          {presentation.description && <p className={styles.description}>{presentation.description}</p>}

          {periodLabel && (
            <span className={styles.contextInfo}>
              <LuCalendarDays size={13} />
              {periodLabel}
            </span>
          )}
        </div>

        <div className={styles.footerWrap}>
          <BaseDivider margin="0" />

          <div className={styles.footer}>
            <div className={styles.footerMeta}>
              <span className={styles.metaItem} title={plural(presentation.projectCount, "projeto", "projetos")}>
                <LuFolder size={15} /> {presentation.projectCount}
              </span>
              <span className={styles.metaItem} title={plural(presentation.participantCount, "membro", "membros")}>
                <LuUsers size={15} /> {presentation.participantCount}
              </span>
            </div>

            {presentation.updatedAt && (
              <span className={styles.metaItem}>
                <LuClock size={13} /> {formatRelativeTimeFromNow(presentation.updatedAt)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresentationCard;
