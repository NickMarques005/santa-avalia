import React from "react";
import { LuFolderOpen, LuChevronRight } from "react-icons/lu";
import styles from "./MoreProjectsCard.module.scss";

export interface MoreProjectsCardProps {
  extraCount: number;
  onOpen?: () => void;
}

const MoreProjectsCard: React.FC<MoreProjectsCardProps> = ({ extraCount, onOpen }) => (
  <article className={styles.moreCard}>
    <span className={styles.moreIcon} aria-hidden="true">
      <LuFolderOpen size={20} />
    </span>
    <div className={styles.moreCount}>+{extraCount}</div>
    <div className={styles.moreLabel}>
      {extraCount === 1 ? "projeto adicional" : "projetos adicionais"}
    </div>
    <button type="button" className={styles.moreLink} onClick={onOpen}>
      Ver todos
      <LuChevronRight size={13} />
    </button>
  </article>
);

export default MoreProjectsCard;
