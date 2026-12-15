import React from "react";
import clsx from "clsx";
import { AWARD_ICONS } from "@/features/awards/constants/awardIcons";
import type { AwardIcon } from "@/features/awards/types/award.types";
import styles from "./AwardBadge.module.scss";

interface AwardBadgeProps {
  name: string;
  icon: AwardIcon;
  className?: string;
}

// Selo de premiação (card/detalhe do projeto). Sem dot: o ícone do prêmio já identifica.
const AwardBadge: React.FC<AwardBadgeProps> = ({ name, icon, className }) => {
  const Icon = AWARD_ICONS[icon]?.icon ?? AWARD_ICONS.trophy.icon;
  return (
    <span className={clsx(styles.badge, className)} title={name}>
      <Icon size={13} aria-hidden="true" />
      <span className={styles.label}>{name}</span>
    </span>
  );
};

export default AwardBadge;
