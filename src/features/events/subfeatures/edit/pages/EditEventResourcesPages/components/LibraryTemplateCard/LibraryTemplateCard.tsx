import React from "react";
import clsx from "clsx";
import { TbLayoutGrid, TbArrowRight } from "react-icons/tb";
import { LibraryTemplateCardProps } from "./types";
import styles from "./LibraryTemplateCard.module.scss";

const LibraryTemplateCard: React.FC<LibraryTemplateCardProps> = ({
  count,
  className,
  onClick,
}) => (
  <button
    type="button"
    className={clsx(styles.card, className)}
    onClick={onClick}
  >
    <div className={styles.iconRing}>
      <TbLayoutGrid size={24} />
    </div>

    <h2 className={styles.title}>Ver biblioteca completa</h2>
    <span className={styles.subtitle}>
      {count != null
        ? `Explore ${count}+ templates disponíveis`
        : "Explore todos os templates disponíveis"}
    </span>

    <span className={styles.cta}>
      Explorar
      <TbArrowRight size={14} />
    </span>
  </button>
);

export default LibraryTemplateCard;
