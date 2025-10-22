import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./GenericButton.module.scss";
import clsx from "clsx";
import { GenericButtonProps } from "./types";
import BaseLoader from "@/shared/components/loader/BaseLoader";

const GenericButton = ({
  onClick,
  textLabel,
  iconLeft,
  iconRight,
  variant = "default",
  subVariant,
  className,
  loading = false,
  showLoader = true,
  loadingText = "Carregando...",
  disabled = false,
  width,
}: GenericButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <button
      onClick={onClick}
      className={clsx(
        styles.container,
        styles[variant],
        subVariant && styles[`${variant}--${subVariant}`],
        isDisabled && styles.disabled,
        loading && styles.loading,
        className
      )}
      style={width ? { width } : undefined}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
    >
      {/* conteúdo permanece no DOM para preservar largura */}
      <span className={styles.content} aria-hidden={loading}>
        {iconLeft && (
          <BaseIcon
            name={iconLeft.name}
            size={iconLeft.size}
            color={iconLeft.color}
          />
        )}

        {textLabel && <span className={styles.label}>{textLabel}</span>}

        {iconRight && (
          <BaseIcon
            name={iconRight.name}
            size={iconRight.size}
            color={iconRight.color}
          />
        )}
      </span>

      {/* overlay quando loading */}
      {loading && (
        <span className={styles.loaderOverlay} role="status" aria-live="polite">
          {showLoader ? (
            <BaseLoader size={16} />
          ) : (
            <span className={styles.loaderLabel}>{loadingText}</span>
          )}
        </span>
      )}
    </button>
  );
};

export default GenericButton;