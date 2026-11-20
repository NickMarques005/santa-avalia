import React from "react";
import clsx from "clsx";
import styles from "./BuilderEventFolderCard.module.scss";
import { BuilderEventFolderCardProps } from "./types";
import { LuCalendar, LuChevronDown, LuChevronRight } from "react-icons/lu";

const BuilderEventFolderCard: React.FC<BuilderEventFolderCardProps> = ({
  eventName,
  eventImage,
  formsCount,
  isExpanded,
  className,
  onToggle,
}) => {
  return (
    <button
      className={clsx(
        styles.card,
        {
          [styles.expanded]: isExpanded,
        },
        className,
      )}
      onClick={onToggle}
      aria-expanded={isExpanded}
    >
      <div className={styles.iconContainer}>
        {eventImage ? (
          <img src={eventImage} alt="" className={styles.eventImage} />
        ) : (
          <div className={styles.placeholderIcon}>
            <LuCalendar color="#666" />
          </div>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.eventName}>{eventName}</h3>
        <span className={styles.formsCount}>
          {formsCount} {formsCount === 1 ? "formulário" : "formulários"}
        </span>
      </div>

      <div className={styles.chevron}>
        {isExpanded ? (
          <LuChevronDown color="currentColor" />
        ) : (
          <LuChevronRight color="currentColor" />
        )}
      </div>
    </button>
  );
};

export default BuilderEventFolderCard;
