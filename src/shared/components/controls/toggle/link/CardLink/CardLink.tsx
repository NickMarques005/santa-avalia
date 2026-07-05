import React from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import styles from "./CardLink.module.scss";
import { CardLinkProps } from "./types";
import { useCanHover } from "@/shared/hooks/ui/useCanHover";

const CardLink: React.FC<CardLinkProps> = ({
  to,
  children,
  className,
  cardBodyClassName,
  linkLabel,
  actions,
  actionsClassName,
  showActionsOnHover = false,
  ...linkProps
}) => {
  const canHover = useCanHover();
  const revealOnHover = showActionsOnHover && canHover;

  return (
    <article className={clsx(styles.cardLink, className)}>
      <Link
        to={to}
        className={styles.stretchLink}
        aria-label={linkLabel}
        tabIndex={0}
        {...linkProps}
      />
      <div className={clsx(styles.cardBody, cardBodyClassName)}>
        {children}
      </div>
      {actions && (
        <div
          className={clsx(
            styles.actionsSlot,
            revealOnHover && styles.actionsSlotHoverReveal,
            actionsClassName,
          )}
        >
          {actions}
        </div>
      )}
    </article>
  );
};

export default CardLink;