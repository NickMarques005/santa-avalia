import React from "react";
import { LuArrowRight } from "react-icons/lu";
import { BiCalendarStar } from "react-icons/bi";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import LiveEventCompactCard from "@/features/events/components/LiveEventCompactCard";
import { CompleteEventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import { LiveEventsCompactContentProps } from "./types";
import styles from "./LiveEventsCompactContent.module.scss";
import clsx from "clsx";

const MAX_VISIBLE_EVENTS = 3;

const LiveEventsCompactContent: React.FC<LiveEventsCompactContentProps> = ({
  events,
  onNavigate,
  headerClassName
}) => {
  const visibleEvents = events.slice(0, MAX_VISIBLE_EVENTS);

  return (
    <>
      <div className={clsx(styles.header, headerClassName)}>
        <div className={styles.iconWrap}>
          <BiCalendarStar size={26} />
        </div>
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
              to={CompleteEventPaths.ROOT}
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
