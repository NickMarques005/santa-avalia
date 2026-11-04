import React from "react";
import { LuArrowRight } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import LiveEventCompactCard from "@/features/events/components/LiveEventCompactCard";
import images from "@/shared/utils/ui/images/images";
import { CompleteEventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import { LiveEventsCompactContentProps } from "./types";
import styles from "./LiveEventsCompactContent.module.scss";
import clsx from "clsx";
import { motion, useReducedMotion, Variants } from "framer-motion";

const MAX_VISIBLE_EVENTS = 3;

const ILLUSTRATION_VARIANTS: Variants = {
  hidden: { opacity: 0, x: -56 },
  visible: {
    opacity: [0, 1, 1],
    x: [-56, 10, 0],
    transition: { delay: 0.5, duration: 0.7, times: [0, 0.6, 1], ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    x: -64,
    transition: {
      x: { duration: 0.15, ease: "easeOut" },
      opacity: { duration: 0.08, delay: 0.07 },
    },
  },
};

const ILLUSTRATION_VARIANTS_REDUCED: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { delay: 0.5, duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

const LiveEventsCompactContent: React.FC<LiveEventsCompactContentProps> = ({
  events,
  onNavigate,
  headerClassName,
  allEventsPath = CompleteEventPaths.ROOT,
}) => {
  const visibleEvents = events.slice(0, MAX_VISIBLE_EVENTS);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <div className={clsx(styles.header, headerClassName)}>
        <motion.img
          src={images.event_images.illustrations.live_event_side_widget_illustration}
          alt=""
          variants={reduceMotion ? ILLUSTRATION_VARIANTS_REDUCED : ILLUSTRATION_VARIANTS}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={styles.illustration}
        />
        <div className={styles.titleContainer}>
          <h1 className={styles.title}>Eventos em andamento</h1>
          <p className={styles.description}>
            Participe ao vivo ou acompanhe os eventos ativos agora.
          </p>
        </div>
      </div>

      <div className={styles.list}>
        {visibleEvents.length === 0 ? (
          <p className={styles.empty}>Nenhum evento em andamento no momento.</p>
        ) : (
          visibleEvents.map((event) => (
            <LiveEventCompactCard
              key={event.id}
              event={event}
              onNavigate={onNavigate}
            />
          ))
        )}
      </div>

      {visibleEvents.length > 0 && (
        <div className={styles.footer}>
          <span onClick={onNavigate} className={styles.footerButton}>
            <ButtonLink
              to={allEventsPath}
              variant="outline"
              scheme="primary"
              width="100%"
              rightIcon={LuArrowRight}
            >
              Ver todos os eventos
            </ButtonLink>
          </span>
        </div>
      )}
    </>
  );
};

export default LiveEventsCompactContent;
