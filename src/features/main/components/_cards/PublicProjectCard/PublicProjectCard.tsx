import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LuCalendar, LuClipboardCheck, LuStar } from "react-icons/lu";
import { FaRegFolderOpen } from "react-icons/fa6";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import styles from "./PublicProjectCard.module.scss";
import { PublicProjectCardProps } from "./types";

const PublicProjectCard: React.FC<PublicProjectCardProps> = ({
  project,
  to,
  showEventName = true,
  index = 0,
  className,
  onClick,
}) => {
  const cardClass = clsx(styles.card, className);
  const eventName = showEventName ? project.eventName : null;
  const evaluationsCount = project.evaluationsCount;
  const hasFooter = !!eventName || !!evaluationsCount;

  const inner = (
    <>
      <div className={clsx(styles.cover, !project.avatarUrl && styles.coverFallback)}>
        {project.avatarUrl ? (
          <img
            src={project.avatarUrl}
            alt={project.name}
            className={styles.coverImage}
            draggable={false}
          />
        ) : (
          <div className={styles.coverIcon}>
            <FaRegFolderOpen size={28} />
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          {project.avgGrade != null && (
            <span className={styles.gradeBadge}>
              <LuStar size={12} />
              {project.avgGrade.toFixed(1)}
              {project.maxScore != null && ` / ${project.maxScore}`}
            </span>
          )}
          <h3 className={styles.title} title={project.name}>
            {project.name}
          </h3>
          {project.description && (
            <p className={styles.description}>{project.description}</p>
          )}
        </div>

        {hasFooter && (
          <div className={styles.footerWrap}>
            <BaseDivider margin="0" />
            <div className={styles.footer}>
              {eventName && (
                <span className={clsx(styles.metaItem, styles.eventName)} title={eventName}>
                  <LuCalendar size={13} />
                  <span className={styles.metaText}>{eventName}</span>
                </span>
              )}
              {!!evaluationsCount && (
                <span className={clsx(styles.metaItem, styles.evaluations)}>
                  <LuClipboardCheck size={14} />
                  {evaluationsCount}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <motion.div
      className={styles.motionWrapper}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.04,
        type: "spring",
        stiffness: 280,
        damping: 26,
      }}
    >
      {to ? (
        <Link
          to={to}
          onClick={onClick}
          className={cardClass}
          aria-label={`Abrir projeto ${project.name}`}
        >
          {inner}
        </Link>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={onClick}
          onKeyDown={(e) => e.key === "Enter" && onClick?.()}
          className={cardClass}
          aria-label={`Abrir projeto ${project.name}`}
        >
          {inner}
        </div>
      )}
    </motion.div>
  );
};

export default PublicProjectCard;
