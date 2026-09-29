import React from "react";
import clsx from "clsx";
import { LuGraduationCap } from "react-icons/lu";
import type { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import styles from "./LiveProjectDisciplineBadge.module.scss";

interface LiveProjectDisciplineBadgeProps {
  discipline: DisciplineItem;
  // pill: chip com fundo (linha de badges do card); plain: sem fundo, pra
  // linhas de lista dentro de popover.
  variant?: "pill" | "plain";
  className?: string;
}

const LiveProjectDisciplineBadge: React.FC<LiveProjectDisciplineBadgeProps> = ({
  discipline,
  variant = "pill",
  className,
}) => (
  <span className={clsx(styles.badge, styles[variant], className)} title={discipline.name}>
    {discipline.avatarUrl ? (
      <img src={discipline.avatarUrl} alt="" className={styles.avatar} />
    ) : (
      <span className={styles.avatarFallback}>
        <LuGraduationCap size={15} />
      </span>
    )}
    <span className={styles.name}>{discipline.name}</span>
  </span>
);

export default LiveProjectDisciplineBadge;
