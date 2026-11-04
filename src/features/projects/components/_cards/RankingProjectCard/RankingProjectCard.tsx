import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { projectViewPath } from "@/features/main/constants/publicProjectPaths";
import styles from "./RankingProjectCard.module.scss";
import { RankingProjectCardProps } from "./types";
import { FaAward, FaMedal, FaTrophy } from "react-icons/fa6";
import { LuFolderOpen } from "react-icons/lu";
import { FiStar, FiTrendingUp, FiUsers } from "react-icons/fi";
const getRankStyle = (rank: number) => {
  if (rank === 1) return "gold";
  if (rank === 2) return "silver";
  if (rank === 3) return "bronze";
  return "default";
};
const RankingProjectCard: React.FC<RankingProjectCardProps> = ({
  project,
  rank,
  isActive = false
}) => {
  const rankStyle = getRankStyle(rank);
  return <article className={clsx(styles.card, styles[rankStyle], {
    [styles.active]: isActive
  })}>
            <div className={clsx(styles.rankBadge, styles[`${rankStyle}Badge`])}>
                <div className={styles.badgeInner}>
                    <span className={styles.rankNumber}>{rank}</span>
                    {rank <= 3 && (rank === 1 ? <FaTrophy color="currentColor" /> : rank === 2 ? <FaMedal color="currentColor" /> : <FaAward color="currentColor" />)}
                </div>
            </div>

            <div className={styles.imageContainer}>
                {project.avatarUrl ? <img src={project.avatarUrl} alt={project.name} className={styles.image} loading="lazy" /> : <div className={styles.imagePlaceholder}>
                        <LuFolderOpen size={48} color="#b6bbc1" />
                    </div>}

                <div className={styles.imageOverlay} />
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>
                    <Link to={projectViewPath(project.slug)} className={styles.titleLink}>
                        {project.name}
                    </Link>
                </h3>

                <div className={styles.stats}>
                    <div className={styles.stat}>
                        <FiStar size={18} color="#f59e0b" />
                        <span className={styles.grade}>{project.avgGrade != null ? project.avgGrade.toFixed(1) : "—"}</span>
                        {project.maxScore != null && <span className={styles.label}>/ {project.maxScore}</span>}
                    </div>

                    <div className={styles.statDivider} />

                    <div className={styles.stat}>
                        <FiUsers size={18} color="#64748b" />
                        <span className={styles.count}>{project.evaluationsCount || 0}</span>
                        <span className={styles.label}>avaliações</span>
                    </div>
                </div>

                {rank <= 3 && <motion.div className={clsx(styles.positionTag, styles[`${rankStyle}Tag`])} initial={{
        opacity: 0,
        y: 10
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.2
      }}>
                        <FiTrendingUp size={14} color="currentColor" />
                        <span>Top {rank}</span>
                    </motion.div>}
            </div>
        </article>;
};
export default RankingProjectCard;