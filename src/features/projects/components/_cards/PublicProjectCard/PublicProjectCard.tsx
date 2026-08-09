import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LuCheck, LuCalendar } from "react-icons/lu";
import styles from "./PublicProjectCard.module.scss";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { PublicProjectCardProps } from "./types";
import { RiFolderOpenFill } from "react-icons/ri";
import { FaStar } from "react-icons/fa6";

const PublicProjectCard: React.FC<PublicProjectCardProps> = ({
  project,
  variant = "vertical",
  to,
  showEventName = true,
  index = 0,
  className,
  onClick
}) => {
  const hasImage = !!project.avatarUrl;
  const isPresented = project.status === "presented";
  const isHorizontal = variant === "horizontal";
  const cardClass = clsx(styles.card, isHorizontal ? styles.horizontal : styles.vertical, className);

  // Badge class depende de ter imagem real ou placeholder
  const badgeClass = clsx(styles.presentedBadge, isPresented && (hasImage ? styles.presentedBadgeActive : styles.presentedBadgeActivePlaceholder));
  const inner = <>
      {/* ── Imagem ── */}
      <div className={styles.imageSection}>
        {hasImage ? <img src={project.avatarUrl!} alt={project.name} className={styles.image} draggable={false} /> : <div className={styles.imagePlaceholder}>
            <div className={styles.iconWrapper}>
              <RiFolderOpenFill size={isHorizontal ? 20 : 26} color="currentColor" />
            </div>
          </div>}

        <div className={styles.statusOverlay}>
          <div className={badgeClass}>
            {isPresented && <LuCheck size={isHorizontal ? 11 : 13} strokeWidth={2.5} />}
          </div>
        </div>
      </div>

      {/* ── Conteúdo ── */}
      <div className={styles.content}>
        <h3 className={styles.title} title={project.name}>
          {project.name}
        </h3>

        <div className={styles.meta}>
          {showEventName && project.eventName && <span className={styles.metaItem}>
              <LuCalendar size={13} color="currentColor" />
              <span className={styles.metaText}>{project.eventName}</span>
            </span>}

          {project.groupMembers && project.groupMembers.length > 0 && <span className={styles.metaItem}>
              <AvatarGroup members={project.groupMembers.map(m => ({
            id: m.id,
            name: m.name,
            avatar: m.avatar ?? undefined
          }))} maxVisible={isHorizontal ? 3 : 4} size={isHorizontal ? 20 : 22} hasLabel={false} />
              <span className={styles.memberCount}>
                {project.groupMembers.length}{" "}
                {project.groupMembers.length === 1 ? "membro" : "membros"}
              </span>
            </span>}
        </div>

        {project.avgGrade != null && <div className={styles.gradeChip}>
            <FaStar size={11} color="#f59e0b" />
            <span className={styles.gradeValue}>
              {project.avgGrade.toFixed(1)}
            </span>
          </div>}
      </div>
    </>;
  return <motion.div className={styles.motionWrapper} initial={{
    opacity: 0,
    y: isHorizontal ? 0 : 12
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    delay: index * 0.04,
    type: "spring",
    stiffness: 280,
    damping: 26
  }}>
      {to ? <Link to={to} onClick={onClick} className={cardClass} aria-label={`Abrir projeto ${project.name}`}>
          {inner}
        </Link> : <div role="button" tabIndex={0} onClick={onClick} onKeyDown={e => e.key === "Enter" && onClick?.()} className={cardClass} aria-label={`Abrir projeto ${project.name}`}>
          {inner}
        </div>}
    </motion.div>;
};
export default PublicProjectCard;