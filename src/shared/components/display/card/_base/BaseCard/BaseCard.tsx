import React from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import styles from "./BaseCard.module.scss";
import { BaseCardProps } from "./types";

const BaseCard: React.FC<BaseCardProps> = ({
  children,
  id,
  className,
  bodyClassName,
  ariaLabel,
  disabled,
  ...rest
}) => {
  const trigger =
    rest.as === "link" ? (
      <Link
        to={rest.to}
        className={styles.trigger}
        aria-label={ariaLabel}
        tabIndex={0}
        role={"link"}
        {...rest.linkProps}
      />
    ) : (
      <button
        type="button"
        role="button"
        className={styles.trigger}
        aria-label={ariaLabel}
        aria-pressed={rest.selected}
        disabled={disabled}
        onClick={rest.onClick}
      />
    );

  return (
    <article id={id} role={"card"} className={clsx(styles.baseCard, className)}>
      {trigger}
      <div className={clsx(styles.cardBody, bodyClassName)}>{children}</div>
    </article>
  );
};

export default BaseCard;
