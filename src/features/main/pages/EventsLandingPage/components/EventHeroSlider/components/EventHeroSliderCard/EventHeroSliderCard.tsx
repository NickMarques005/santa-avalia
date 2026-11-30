import React, { useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";
import clsx from "clsx";
import { LuArrowRight, LuCalendarFold, LuClock, LuMapPin } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";
import { formatCount } from "@/shared/utils/string/pluralize";
import useNow from "@/shared/hooks/time/now/useNow";
import images from "@/shared/utils/ui/images/images";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import { buildEventDayProgress, countEventDays } from "@/features/events/subfeatures/live/helpers/eventDays";
import styles from "./EventHeroSliderCard.module.scss";
import { EventHeroSliderCardProps } from "./types";
import {
  contentContainerVariants,
  contentItemVariants,
} from "../../constants/eventHeroCardSlideAnimations";

const formatEndsIn = (daysLeft: number) =>
  daysLeft === 0 ? "Termina hoje" : daysLeft === 1 ? "Termina amanhã" : `Termina em ${daysLeft} dias`;

const formatStartsIn = (days: number): React.ReactNode =>
  days === 0 ? "Começa hoje" : days === 1 ? "Começa amanhã" : <>Começa em <strong>{days}</strong> dias</>;

const EventHeroSliderCard: React.FC<EventHeroSliderCardProps> = ({
  event,
  position,
  to,
}) => {
  const isActive = position === "active";
  const now = useNow();
  const period = formatPeriodLabel(event.startDate, event.endDate);
  const status = getEventStatusDisplay(event.status);
  const isUpcoming = event.status === "upcoming";
  const nowDate = new Date(now);
  const progress = isUpcoming ? null : buildEventDayProgress(event.startDate, event.endDate, nowDate);
  // Dias corridos até o início, no fuso do evento (hoje → 0; atrasado no back também cai em 0).
  const daysToStart = isUpcoming ? Math.max(countEventDays(nowDate.toISOString(), event.startDate) - 1, 0) : 0;
  // Conteúdo nunca remonta: ao ficar ativo replaya a entrada; ao sair, só esmaece.
  const controls = useAnimationControls();
  useEffect(() => {
    if (!isActive) {
      void controls.start("dimmed");
      return;
    }
    controls.set("hidden");
    void controls.start("visible");
  }, [isActive, controls]);
  const statsText = [
    event.memberCount > 0 && formatCount(event.memberCount, "membro", "membros"),
    event.projectCount > 0 && formatCount(event.projectCount, "projeto", "projetos"),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className={clsx(styles.card, isActive ? styles.cardActive : styles.cardAdjacent)}>
      <div className={styles.imageArea}>
        {event.imageUrl ? (
          <img src={event.imageUrl} alt="" className={styles.image} draggable={false} />
        ) : (
          <div
            className={styles.imagePlaceholder}
            style={{
              ["--placeholder-bg-image" as string]: `url(${images.generic_images.illustration.slider_card_background_illustraton})`,
            }}
          >
            <img
              src={images.event_images.logo.santaavalia_event_vector_icon}
              alt=""
              aria-hidden
              className={styles.imagePlaceholderIcon}
              draggable={false}
            />
          </div>
        )}

        {/* Exceção pedida à regra "sem dot": no hero público o dot pulsando é o sinal de "ao vivo".
            A caminho segue a regra: ícone do status, sem dot. */}
        <span className={styles.statusBadge}>
          {isUpcoming ? <status.icon size={14} aria-hidden /> : <span className={styles.statusDot} aria-hidden />}
          {isUpcoming ? "Em breve" : status.label}
        </span>
      </div>

      <motion.div
        className={styles.content}
        variants={contentContainerVariants}
        initial={isActive ? "hidden" : "dimmed"}
        animate={controls}
      >
        <motion.div className={styles.heading} variants={contentItemVariants}>
          <h2 className={styles.title}>{event.name}</h2>
          {event.shortDescription && <p className={styles.description}>{event.shortDescription}</p>}
        </motion.div>

        <motion.ul className={styles.meta} variants={contentItemVariants}>
          {period.main && (
            <li className={styles.metaItem}>
              <LuCalendarFold size={16} aria-hidden />
              <span className={styles.metaText}>{period.main}</span>
            </li>
          )}
          {event.locationName && (
            <li className={styles.metaItem}>
              <LuMapPin size={16} aria-hidden />
              <span className={styles.metaText}>{event.locationName}</span>
            </li>
          )}
        </motion.ul>

        {progress && (
          <motion.div className={styles.progress} variants={contentItemVariants}>
            <span className={styles.progressDay}>
              Dia {progress.current} de {progress.total}
            </span>
            <span
              className={styles.progressTrack}
              role="progressbar"
              aria-label="Andamento do evento"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress.elapsedRatio * 100)}
            >
              <span style={{ width: `${Math.max(progress.elapsedRatio * 100, 2)}%` }} />
            </span>
            <span className={styles.progressEnds}>{formatEndsIn(progress.daysLeft)}</span>
          </motion.div>
        )}

        {isUpcoming && (
          <motion.div className={styles.countdown} variants={contentItemVariants}>
            <LuClock size={18} aria-hidden />
            <span>{formatStartsIn(daysToStart)}</span>
          </motion.div>
        )}

        <motion.footer className={styles.footer} variants={contentItemVariants}>
          <div className={styles.stats}>
            {event.memberPreview.length > 0 && (
              <AvatarGroup
                members={event.memberPreview.map((person) => ({
                  id: person.id,
                  name: person.name,
                  avatar: person.avatarUrl ?? undefined,
                }))}
                count={event.memberCount}
                maxVisible={3}
                size={32}
                hasLabel={false}
              />
            )}
            {/* projectCount 0 = organizador escondeu os projetos. */}
            {statsText && <span className={styles.statsText}>{statsText}</span>}
          </div>

          {/* Sempre montado (o rodapé não muda de layout); nos cards ao lado o visibility: hidden do CSS
              esconde e tira do foco/leitor de tela. */}
          <ButtonLink
            to={to}
            variant="filled"
            scheme="primary"
            radius="pill"
            rightIcon={LuArrowRight}
            className={styles.action}
          >
            Ver evento
          </ButtonLink>
        </motion.footer>
      </motion.div>
    </article>
  );
};

export default EventHeroSliderCard;
