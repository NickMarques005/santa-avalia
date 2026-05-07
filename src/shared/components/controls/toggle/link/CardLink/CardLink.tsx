import React from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import styles from "./CardLink.module.scss";
import { CardLinkProps } from "./types";

const CardLink: React.FC<CardLinkProps> = ({
  to,
  children,
  className,
  linkLabel,
  ...linkProps
}) => {
  return (
    <article className={clsx(styles.cardLink, className)}>
      <Link
        to={to}
        className={styles.stretchLink}
        aria-label={linkLabel}
        tabIndex={0}
        {...linkProps}
      />
      <div className={styles.cardBody}>{children}</div>
    </article>
  );
};

export default CardLink;