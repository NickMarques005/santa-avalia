import {
  LuMapPin,
  LuCalendarDays,
  LuFolder,
  LuUsers,
  LuUserPlus,
} from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import Tooltip from "@mui/material/Tooltip";
import styles from "./MainFeaturedSliderCard.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import type { MainFeaturedSliderCardProps } from "./types";
import {
  formatDay,
  formatMonthShort,
  formatDateCustom,
} from "@/shared/utils/date/formatDate";
import type { FeaturedEventItem } from "@/shared/types/features/event/event.item.types";
import images from "@/shared/utils/ui/images/images";

const getDateRangeLabel = (startDate: string, endDate?: string | null) => {
  if (!endDate || endDate === startDate) return formatDateCustom(startDate);
  return `${formatDateCustom(startDate)} – ${formatDateCustom(endDate)}`;
};

type PrimaryAction = "enter" | "request" | null;

const getPrimaryAction = (item: FeaturedEventItem): PrimaryAction => {
  if (item.isUserMember) return "enter";
  if (!item.isOpenForRegistration || !item.availableVacancies) return null;
  return item.allowsDirectJoin ? "enter" : "request";
};

const MainFeaturedSliderCard = ({
  item,
  onEnter,
  onRequestJoin,
}: MainFeaturedSliderCardProps) => {
  const primaryAction = getPrimaryAction(item);
  const fallbackBackground =
    images.generic_images.illustration.featured_event_background;
  const backgroundImage = item.imageUrl || fallbackBackground;

  const handleAvailableVacanciesLabel = (availableVacancies: number) => {
    return `${availableVacancies} vaga${availableVacancies > 1 ? "s" : ""} disponíve${availableVacancies > 1 ? "is" : "l"}`;
  };

  return (
    <div className={styles.card}>
      {backgroundImage && (
        <div
          className={styles.background}
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      <div className={styles.overlay} />

      <div className={styles.topRow}>
        <div className={styles.badges}>
          <Tooltip title="Em destaque" enterTouchDelay={0}>
            <span className={styles.featuredBadge}>
              <FaStar size={12} />
              <span className={styles.featuredBadgeText}>Em destaque</span>
            </span>
          </Tooltip>
          {item.isOpenForRegistration && (
            <Tooltip title="Inscrições abertas" enterTouchDelay={0}>
              <span className={styles.openBadge}>
                <span className={styles.secondaryBadgeDot} />
                <span className={styles.secondaryBadgeText}>
                  Inscrições abertas
                </span>
              </span>
            </Tooltip>
          )}
          {item.status === "in_progress" && (
            <Tooltip title="Em andamento" enterTouchDelay={0}>
              <span className={styles.progressBadge}>
                <span className={styles.secondaryBadgeDot} />
                <span className={styles.secondaryBadgeText}>Em andamento</span>
              </span>
            </Tooltip>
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
        <h3 className={styles.title}>{item.name}</h3>
        <div className={styles.metaRow}>
          {item.locationName && (
            <p className={styles.meta}>
              <LuMapPin size={14} />
              {item.locationName}
            </p>
          )}
          {item.startDate && (
            <p className={styles.meta}>
              <LuCalendarDays size={13} />
              {getDateRangeLabel(item.startDate, item.endDate)}
            </p>
          )}
        </div>
        <div className={styles.statsRow}>
          {item.projectCount != null && (
            <span className={styles.stat}>
              <LuFolder size={12} />
              {item.projectCount} projetos
            </span>
          )}
          {item.memberCount != null && (
            <span className={styles.stat}>
              <LuUsers size={12} />
              {item.memberCount} membros
            </span>
          )}
          {!!item.availableVacancies && (
            <span className={`${styles.stat} ${styles.statVacancy}`}>
              <LuUserPlus size={12} />
              {handleAvailableVacanciesLabel(item.availableVacancies)}
            </span>
          )}
        </div>
        <div className={styles.actions}>
          {primaryAction && (
            <Button
              scheme="primary"
              variant="filled"
              size="sm"
              radius="pill"
              onClick={() =>
                primaryAction === "enter"
                  ? onEnter?.(item.id)
                  : onRequestJoin?.(item.id)
              }
              className={styles.ctaButton}
            >
              {primaryAction === "enter"
                ? "Entrar no evento"
                : "Solicitar entrada"}
            </Button>
          )}
          <ButtonLink
            to={`/eventos/${item.slug}`}
            scheme="neutral"
            variant="outline"
            size="sm"
            radius="pill"
            className={styles.detailsLink}
          >
            Ver detalhes
          </ButtonLink>
        </div>
      </div>
    </div>
  );
};

export default MainFeaturedSliderCard;
