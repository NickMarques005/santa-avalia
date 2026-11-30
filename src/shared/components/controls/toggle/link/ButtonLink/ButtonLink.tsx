import { forwardRef } from "react";
import clsx from "clsx";
import { Link as RouterLink } from "react-router-dom";
import styles from "./ButtonLink.module.scss";
import NeuroNoiseShader from "@/shared/components/primitives/background/NeuroNoiseShader";
import { ButtonLinkProps } from "@/shared/types/components/toggle.types";
import { BUTTON_ICON_SIZE } from "@/shared/constants/controls/control-size.constants";

const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  (
    {
      children,
      variant = "filled",
      scheme = "primary",
      size = "md",
      radius = "pill",
      iconOnly = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      iconSize,
      external = false,
      width,
      height,
      style,
      className,
      "aria-label": ariaLabel,
      onClick,
      ...rest
    },
    ref,
  ) => {
    const isIconOnly = iconOnly && (LeftIcon || RightIcon);
    const isBlock = variant === "block";
    const resolvedIconSize = iconSize ?? BUTTON_ICON_SIZE[size];

    const cssVars = {
      ...(width && { width: typeof width === "number" ? `${width}px` : width }),
      ...(height && { height: typeof height === "number" ? `${height}px` : height }),
      ...style,
    } as React.CSSProperties;

    const linkClass = clsx(
      styles.button,
      styles[`scheme-${scheme}`],
      isBlock ? styles["variant-block"] : styles[`variant-${variant}`],
      !isBlock && styles[`size-${size}`],
      !isBlock && styles[`radius-${radius}`],
      isIconOnly && styles.iconOnly,
      className,
    );

    const content = (
      <>
        {variant === "caustics" && <NeuroNoiseShader scale={0.075} intensity={0.4} speed={1} />}
        <span className={styles.content}>
          {LeftIcon && (
            <span className={styles.iconLeft} aria-hidden="true">
              <LeftIcon size={resolvedIconSize} color={"currentColor"} />
            </span>
          )}
          {!isIconOnly && children && (
            <span className={styles.label}>{children}</span>
          )}
          {RightIcon && (
            <span className={styles.iconRight} aria-hidden="true">
              <RightIcon size={resolvedIconSize} color={"currentColor"} />
            </span>
          )}
        </span>
      </>
    );

    const commonProps = {
      className: linkClass,
      style: cssVars,
      "aria-label": ariaLabel,
      onClick,
    };

    if ("to" in rest && rest.to) {
      return (
        <RouterLink ref={ref} to={rest.to} {...commonProps}>
          {content}
        </RouterLink>
      );
    }

    if ("href" in rest && rest.href) {
      const externalProps = external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {};

      return (
        <a ref={ref} href={rest.href} {...externalProps} {...commonProps}>
          {content}
        </a>
      );
    }

    return null;
  },
);

ButtonLink.displayName = "ButtonLink";

export default ButtonLink;
