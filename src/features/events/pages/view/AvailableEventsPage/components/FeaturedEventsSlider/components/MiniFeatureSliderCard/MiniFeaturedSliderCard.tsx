import { isEventFinished } from "@/features/events/types/event.structure.types";
import { LuMapPin, LuFolder, LuUsers } from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import styles from "./MiniFeaturedSliderCard.module.scss";
import { formatDay, formatMonthShort } from "@/shared/utils/date/formatDate";
import type { MiniFeaturedSliderCardProps } from "./types";
import type { FeaturedEventItem } from "@/features/events/types/event.item.types";
import images from "@/shared/utils/ui/images/images";
import clsx from "clsx";

type SecondaryBadge = "open" | "in_progress" | "completed" | "published" | null;

const SECONDARY_BADGE_LABEL: Record<Exclude<SecondaryBadge, null>, string> = {
  open: "Inscrições abertas",
  in_progress: "Em andamento",
  completed: "Concluído",
  published: "Publicado",
};

const SECONDARY_BADGE_CLASS: Record<Exclude<SecondaryBadge, null>, string> = {
  open: styles.openBadge,
  in_progress: styles.progressBadge,
  completed: styles.completedBadge,
  published: styles.publishedBadge,
};

const getSecondaryBadge = (item: FeaturedEventItem): SecondaryBadge => {
  if (item.isOpenForRegistration) return "open";
  if (item.status === "in_progress") return "in_progress";
  if (isEventFinished(item.status)) return "completed";
  if (item.isPublished) return "published";
  return null;
};

const MiniFeaturedSliderCard = ({ item }: MiniFeaturedSliderCardProps) => {
  const secondaryBadge = getSecondaryBadge(item);
  const fallbackBackground =
    images.generic_images.illustration.featured_event_background;
  const backgroundImage = item.imageUrl || fallbackBackground;

  return (
    <div className={styles.card}>
      {backgroundImage && (
        <div
          className={clsx(styles.background)}
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      <div className={styles.overlay} />

      <div className={styles.topRow}>
        <div className={styles.badges}>
          <MuiTooltip title="Em destaque" enterTouchDelay={0}>
            <span className={styles.featuredBadge}>
              <FaStar size={12} />
              <span className={styles.featuredBadgeText}>Em destaque</span>
            </span>
          </MuiTooltip>
          {secondaryBadge && (
            <MuiTooltip
              title={SECONDARY_BADGE_LABEL[secondaryBadge]}
              enterTouchDelay={0}
            >
              <span className={SECONDARY_BADGE_CLASS[secondaryBadge]}>
                <span className={styles.secondaryBadgeDot} />
                <span className={styles.secondaryBadgeText}>
                  {SECONDARY_BADGE_LABEL[secondaryBadge]}
                </span>
              </span>
            </MuiTooltip>
          )}
        </div>
        {item.startDate && (
          <div className={styles.dateBadge}>
            <span className={styles.dateDay}>{formatDay(item.startDate)}</span>
            <span className={styles.dateMonth}>
              {formatMonthShort(item.startDate)}
            </span>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <h4 className={styles.title}>{item.name}</h4>
        {item.locationName && (
          <p className={styles.meta}>
            <LuMapPin size={12} />
            {item.locationName}
          </p>
        )}
        <div className={styles.statsRow}>
          {item.projectCount != null && (
            <span className={styles.stat}>
              <LuFolder size={11} />
              {item.projectCount} projetos
            </span>
          )}
          {item.memberCount != null && (
            <span className={styles.stat}>
              <LuUsers size={11} />
              {item.memberCount} membros
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MiniFeaturedSliderCard;
