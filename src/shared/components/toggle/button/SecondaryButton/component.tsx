import { FC } from "react";
import styles from "./SecondaryButton.module.scss";
import clsx from "clsx";
import BaseLoader from "@/shared/components/loader/BaseLoader";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { SecondaryButtonProps } from "./types";

const SecondaryButton: FC<SecondaryButtonProps> = ({
  onClick,
  text,
  type = "button",
  disabled = false,
  loading = false,
  loadingText = "Salvando...",
  showLoader = false,
  loaderComponent,
  iconLeftName,
  iconRightName,
  iconLeftColor,
  iconRightColor,
  iconLeftSize = 18,
  iconRightSize = 18,
  className,
  variant = "default",
  size = "md",
  radius = "rounded",
  width,
  autoIconPadding = false,
}) => {
  const isDisabled = disabled || loading;

  const getColorByVariant = () => {
    const variantColors: Record<string, string> = {
      default: "#ffffff",
      light: "#c64e4e",
      white: "#ffffff",
      ghost: "#ffffff",
      "filled-black": "#ffffff",
      "outlined-black": "#111827",
      "filled-red": "#ffffff",
      "outlined-red": "#bf1f2a",
      "filled-wine": "#ffffff",
      "outlined-wine": "#6b1020",
      danger: "#ff1530",
      simple: "#666666",
      "outlined-white": "#ffffff",
    };
    return variantColors[variant] || "#000000";
  };

  const iconColorLeft = iconLeftColor || getColorByVariant();
  const iconColorRight = iconRightColor || getColorByVariant();

  const paddingLeft = autoIconPadding && iconLeftName ? "0.95rem" : undefined;
  const paddingRight = autoIconPadding && iconRightName ? "0.95rem" : undefined;

  const cssVars = {
    width,
    ...(paddingLeft && { ["--btn-padding-left"]: paddingLeft }),
    ...(paddingRight && { ["--btn-padding-right"]: paddingRight }),
  } as React.CSSProperties;

  return (
    <button
      onClick={onClick}
      type={type}
      disabled={isDisabled}
      className={clsx(
        styles.secondaryButton,
        styles[variant],
        styles[size],
        styles[radius],
        loading && styles.loading,
        className
      )}
      style={cssVars}
      aria-disabled={isDisabled}
      aria-busy={loading}
    >
      <span className={styles.content} aria-hidden={loading}>
        {iconLeftName && (
          <span className={styles.iconLeft}>
            <BaseIcon name={iconLeftName} size={iconLeftSize} color={iconColorLeft} />
          </span>
        )}
        {text && <span className={styles.label}>{text}</span>}
        {iconRightName && (
          <span className={styles.iconRight}>
            <BaseIcon name={iconRightName} size={iconRightSize} color={iconColorRight} />
          </span>
        )}
      </span>

      {loading && (
        <span className={styles.loaderOverlay} role="status" aria-live="polite">
          {showLoader ? (
            loaderComponent ?? <BaseLoader size={16} color={getColorByVariant()} />
          ) : (
            <span className={styles.loaderLabel}>{loadingText}</span>
          )}
        </span>
      )}
    </button>
  );
};

export default SecondaryButton;