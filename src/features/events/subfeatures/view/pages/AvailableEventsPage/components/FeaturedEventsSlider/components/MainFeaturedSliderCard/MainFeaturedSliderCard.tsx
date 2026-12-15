import {
  LuMapPin,
  LuCalendarDays,
  LuFolder,
  LuUsers,
  LuUserPlus,
  LuStar,
  LuDoorOpen,
  LuRadio,
} from "react-icons/lu";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { APP_EVENT_STATUS_BADGE_CONFIG } from "@/shared/constants/component/event-status.map.labels";
import clsx from "clsx";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import styles from "./MainFeaturedSliderCard.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import type { MainFeaturedSliderCardProps } from "./types";
import {
  formatDay,
  formatMonthShort,
  formatDateCustom,
} from "@/shared/utils/date/formatDate";
import type { FeaturedEventItem } from "@/shared/types/event/event.item.types";
import images from "@/shared/utils/ui/images/images";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import { isEventFinished } from "@/shared/types/event/event.structure.types";

const getDateRangeLabel = (startDate: string, endDate?: string | null) => {
  if (!endDate || endDate === startDate) return formatDateCustom(startDate);
  return `${formatDateCustom(startDate)} – ${formatDateCustom(endDate)}`;
};

type PrimaryAction = "collaborate" | "join" | "request" | null;

const PRIMARY_ACTION_LABEL: Record<Exclude<PrimaryAction, null>, string> = {
  collaborate: "Colaborar",
  join: "Entrar no evento",
  request: "Solicitar entrada",
};

// Membro colabora (vai para o evento). Quem está de fora só entra com inscrição aberta, evento não
// terminado e vaga sobrando (`availableVacancies` nulo = sem limite); o back reforça a mesma regra.
const getPrimaryAction = (item: FeaturedEventItem): PrimaryAction => {
  if (item.isUserMember) return "collaborate";
  if (!item.isOpenForRegistration || isEventFinished(item.status) || item.availableVacancies === 0) return null;
  return item.allowsDirectJoin ? "join" : "request";
};

const MainFeaturedSliderCard = ({
  item,
  onEnter,
  onRequestJoin,
}: MainFeaturedSliderCardProps) => {
  const primaryAction = getPrimaryAction(item);
  const finishedDisplay = getEventStatusDisplay(item.status);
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
          {/* Mesma estrutura (ícone + rótulo, pílula) pra todos; os de foco
              (destaque / em andamento) trocam pastel por cor sólida + brilho. */}
          <MuiTooltip title="Em destaque" enterTouchDelay={0}>
            <span className={styles.badgeHolder}>
              <CustomBadge
                size="sm"
                icon={LuStar}
                label="Em destaque"
                color="#ffffff"
                bgColor="linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)"
                className={clsx(styles.badge, styles.badgeFocus, styles.badgeFeatured)}
              />
            </span>
          </MuiTooltip>
          {item.isOpenForRegistration && (
            <MuiTooltip title="Inscrições abertas" enterTouchDelay={0}>
              <span className={styles.badgeHolder}>
                <CustomBadge
                  size="sm"
                  icon={LuDoorOpen}
                  label="Inscrições abertas"
                  color="#047857"
                  bgColor="#ecfdf5"
                  className={styles.badge}
                />
              </span>
            </MuiTooltip>
          )}
          {isEventFinished(item.status) && (
            <MuiTooltip title={finishedDisplay.label} enterTouchDelay={0}>
              <span className={styles.badgeHolder}>
                <CustomBadge
                  size="sm"
                  icon={finishedDisplay.icon}
                  label={finishedDisplay.label}
                  color={APP_EVENT_STATUS_BADGE_CONFIG[item.status].text}
                  bgColor={APP_EVENT_STATUS_BADGE_CONFIG[item.status].bg}
                  className={styles.badge}
                />
              </span>
            </MuiTooltip>
          )}
          {item.status === "in_progress" && (
            <MuiTooltip title="Em andamento" enterTouchDelay={0}>
              <span className={styles.badgeHolder}>
                <CustomBadge
                  size="sm"
                  icon={LuRadio}
                  label="Em andamento"
                  color="#ffffff"
                  bgColor="linear-gradient(135deg, #f97316 0%, #dc2626 100%)"
                  className={clsx(styles.badge, styles.badgeFocus, styles.badgeLive)}
                />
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
                // "join" e "request" usam a mesma mutation: o back decide se entra na hora ou cria solicitação.
                primaryAction === "collaborate" ? onEnter?.(item) : onRequestJoin?.(item)
              }
              className={styles.ctaButton}
            >
              {PRIMARY_ACTION_LABEL[primaryAction]}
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
