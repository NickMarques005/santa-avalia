import { forwardRef, useMemo } from "react";
import clsx from "clsx";
import { Link as RouterLink } from "react-router-dom";
import styles from "./BaseLink.module.scss";
import { BaseLinkProps } from "./types";

const BaseLink = forwardRef<HTMLElement, BaseLinkProps>(
  (
    {
      to,
      href,
      onClick,
      children,
      variant = "default",
      size = "md",
      isToggle = false,
      radius = "rounded",
      className,
      containerClassName,
      leftIcon,
      rightIcon,
      iconOnly = false,
      iconSize,
      title,
      style,
      ...rest
    },
    ref
  ) => {
    const isIconLink = iconOnly && (leftIcon || rightIcon);

    const computedStyles = useMemo(() => {
      if (!isIconLink || !iconSize) return style;
      return {
        ["--icon-link-size" as string]: `${iconSize}px`,
        ...style,
      };
    }, [isIconLink, iconSize, style]);

    const containerClass = clsx(
      styles.container,
      containerClassName,
      isToggle && styles.toggle
    );

    const linkClass = clsx(
      styles.link,
      styles[variant],
      styles[size],
      styles[radius],
      isIconLink && styles.iconLink,
      className
    );

    const ariaLabel = rest["aria-label"] || (isIconLink ? title : undefined);
    const computedTitle = title || (isIconLink ? ariaLabel : undefined);

    const renderContent = () => (
      <>
        {leftIcon && (
          <span className={styles.iconLeft} aria-hidden="true">
            {leftIcon}
          </span>
        )}

        {!isIconLink && children && (
          <span className={styles.label}>{children}</span>
        )}

        {rightIcon && (
          <span className={styles.iconRight} aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </>
    );

    const commonProps = {
      className: linkClass,
      onClick,
      title: computedTitle,
      "aria-label": ariaLabel,
      ...rest,
    };

    if (to) {
      return (
        <div className={containerClass} style={computedStyles}>
          <RouterLink
            ref={ref as React.Ref<HTMLAnchorElement>}
            to={to}
            {...commonProps}
          >
            {renderContent()}
          </RouterLink>
        </div>
      );
    }

    if (href) {
      return (
        <div className={containerClass} style={computedStyles}>
          <a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            {...commonProps}
          >
            {renderContent()}
          </a>
        </div>
      );
    }

    return (
      <div className={containerClass} style={computedStyles}>
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          {...commonProps}
          className={clsx(linkClass, styles.buttonReset)}
        >
          {renderContent()}
        </button>
      </div>
    );
  }
);

BaseLink.displayName = "BaseLink";

export default BaseLink;