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
  iconLeftSize = 18,
  iconRightSize = 18,
  className,
  variant = "default",
  size = "md",
  radius = "rounded",
  width,
  autoIconPadding = false,
  style,
}) => {
  const isDisabled = disabled || loading;

  const paddingLeft = autoIconPadding && iconLeftName ? "0.95rem" : undefined;
  const paddingRight = autoIconPadding && iconRightName ? "0.95rem" : undefined;

  const cssVars = {
    width,
    ...(paddingLeft && { ["--btn-padding-left"]: paddingLeft }),
    ...(paddingRight && { ["--btn-padding-right"]: paddingRight }),
    ...style,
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
            <BaseIcon name={iconLeftName} size={iconLeftSize} color="currentColor" />
          </span>
        )}
        {text && <span className={styles.label}>{text}</span>}
        {iconRightName && (
          <span className={styles.iconRight}>
            <BaseIcon name={iconRightName} size={iconRightSize} color="currentColor" />
          </span>
        )}
      </span>

      {loading && (
        <span className={styles.loaderOverlay} role="status" aria-live="polite">
          {showLoader ? (
            loaderComponent ?? <BaseLoader size={16} />
          ) : (
            <span className={styles.loaderLabel}>{loadingText}</span>
          )}
        </span>
      )}
    </button>
  );
};

export default SecondaryButton;