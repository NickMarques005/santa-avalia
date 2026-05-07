import { MouseEvent } from "react";
import clsx from "clsx";
import { Link as RouterLink } from "react-router-dom";
import styles from "./TextLink.module.scss";
import { TextLinkProps } from "./types";

const TextLink = ({
  children,
  variant = "default",
  size = "md",
  underline = "always",
  disabled = false,
  iconLeft,
  iconRight,
  className,
  ...rest
}: TextLinkProps) => {
  const linkClass = clsx(
    styles.textLink,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    styles[`underline-${underline}`],
    disabled && styles.disabled,
    className
  );

  const content = (
    <>
      {iconLeft && (
        <span className={styles.icon} aria-hidden="true">
          {iconLeft}
        </span>
      )}
      {children}
      {iconRight && (
        <span className={styles.icon} aria-hidden="true">
          {iconRight}
        </span>
      )}
    </>
  );

  if ("to" in rest && rest.to) {
    return (
      <RouterLink to={rest.to} className={linkClass}>
        {content}
      </RouterLink>
    );
  }

  if ("href" in rest && rest.href) {
    const { href, target, rel } = rest as {
      href: string;
      target?: string;
      rel?: string;
    };

    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        className={linkClass}
      >
        {content}
      </a>
    );
  }

  if ("onClick" in rest && rest.onClick) {
    return (
      <button
        type="button"
        onClick={rest.onClick as (e: MouseEvent<HTMLButtonElement>) => void}
        disabled={disabled}
        className={clsx(linkClass, styles.buttonReset)}
      >
        {content}
      </button>
    );
  }

  return null;
};

export default TextLink;