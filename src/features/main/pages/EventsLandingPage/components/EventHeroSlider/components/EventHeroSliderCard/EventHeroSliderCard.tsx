import React from "react";
import { motion } from "framer-motion";
import { FiUsers } from "react-icons/fi";
import { MdFiberManualRecord } from "react-icons/md";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";
import styles from "./EventHeroSliderCard.module.scss";
import { EventHeroSliderCardProps } from "./types";
import {
  contentContainerVariants,
  contentItemVariants,
} from "../../constants/eventHeroCardSlideAnimations";
import images from "@/shared/utils/ui/images/images";
import clsx from "clsx";
import { LuCalendarFold, LuMapPin } from "react-icons/lu";

const EventHeroSliderCard: React.FC<EventHeroSliderCardProps> = ({
  event,
  position,
  to,
}) => {
  const isActive = position === "active";
  const period = formatPeriodLabel(event.startDate, event.endDate);

  return (
    <div
      className={clsx(
        styles.card,
        isActive ? styles.cardActive : styles.cardAdjacent,
      )}
    >
      {/* Imagem */}
      <div className={styles.imageArea}>
        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.name}
            className={styles.image}
            draggable={false}
          />
        ) : (
          <div
            className={styles.imagePlaceholder}
            style={{
              ["--placeholder-bg-image" as string]: `url(${images.generic_images.illustration.slider_card_background_illustraton})`,
            }}
          >
            <img
              src={images.event_images.logo.santaavalia_event_vector_icon}
              alt="Imagem de icone fallback do evento"
              aria-hidden
              className={styles.imagePlaceholderIcon}
              draggable={false}
            />
          </div>
        )}

        {!isActive && <div className={styles.adjacentOverlay} />}

        <div className={styles.liveBadge}>
          <MdFiberManualRecord size={9} className={styles.liveDot} />
          Em andamento
        </div>
      </div>

      <motion.div
        className={styles.content}
        key={`content-${event.id}-${isActive}`}
        variants={isActive ? contentContainerVariants : undefined}
        initial={isActive ? "hidden" : false}
        animate={isActive ? "visible" : false}
      >
        <motion.h2
          className={styles.title}
          variants={isActive ? contentItemVariants : undefined}
        >
          {event.name}
        </motion.h2>

        {event.shortDescription && (
          <motion.p
            className={styles.description}
            variants={isActive ? contentItemVariants : undefined}
          >
            {event.shortDescription}
          </motion.p>
        )}

        <motion.div
          className={styles.meta}
          variants={isActive ? contentItemVariants : undefined}
        >
          {period.main && (
            <span className={styles.chip}>
              <LuCalendarFold size={14} />
              <span className={styles.chipText}>
                {period.main}
                {period.sub && ` · ${period.sub}`}
              </span>
            </span>
          )}
          {event.locationName && (
            <span className={styles.chip}>
              <LuMapPin size={14} />
              <span className={styles.chipText}>{event.locationName}</span>
            </span>
          )}
          {event.memberCount != null && event.memberCount > 0 && (
            <span className={styles.chip}>
              <FiUsers size={14} />
              <span className={styles.chipText}>
                {event.memberCount} colaborador
                {event.memberCount !== 1 ? "es" : ""}
              </span>
            </span>
          )}
        </motion.div>

        {isActive && (
          <motion.div className={styles.action} variants={contentItemVariants}>
            <ButtonLink
              to={to}
              variant="filled"
              scheme="primary"
              radius="rounded"
              className={styles.actionLink}
              //containerClassName={styles.actionLinkContainer}
            >
              Ver evento
            </ButtonLink>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default EventHeroSliderCard;
