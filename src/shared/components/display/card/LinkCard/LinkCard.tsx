import React from "react";
import clsx from "clsx";
import { LuChevronRight } from "react-icons/lu";
import BaseCard from "@/shared/components/display/card/_base/BaseCard/BaseCard";
import styles from "./LinkCard.module.scss";
import { LinkCardProps } from "./types";

const LinkCard: React.FC<LinkCardProps> = ({
  id,
  to,
  title,
  description,
  icon,
  className,
  ariaLabel,
  linkProps,
}) => {
  return (
    <BaseCard
      as="link"
      to={to}
      id={id}
      ariaLabel={ariaLabel ?? title}
      linkProps={linkProps}
    >
      <div className={clsx(styles.linkCard, className)}>
        {icon}
        <div className={styles.info}>
          <span className={styles.title}>{title}</span>
          {description && (
            <span className={styles.description}>{description}</span>
          )}
        </div>
        <LuChevronRight className={styles.chevron} aria-hidden="true" />
      </div>
    </BaseCard>
  );
};

export default LinkCard;
