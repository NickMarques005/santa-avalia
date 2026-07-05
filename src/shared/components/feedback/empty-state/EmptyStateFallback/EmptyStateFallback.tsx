import { FiInbox } from "react-icons/fi";
import clsx from "clsx";
import styles from "./EmptyStateFallback.module.scss";
import type { EmptyStateFallbackProps } from "./types";

const DEFAULT_TITLE = "Nenhum item encontrado.";
const DEFAULT_DESCRIPTION = "Oops! Parece que não há nada aqui.";
const DEFAULT_ICON = <FiInbox aria-hidden="true" />;

const detectIconType = (
  icon: React.ReactNode,
): "react-icon" | "emoji" | "custom" => {
  if (typeof icon === "string") {
    const emojiRegex = /[\p{Emoji}\p{Emoji_Presentation}]/u;
    return emojiRegex.test(icon) ? "emoji" : "custom";
  }
  if (
    icon &&
    typeof icon === "object" &&
    "type" in icon &&
    icon.type === "span"
  ) {
    return "emoji";
  }
  // Assumindo que qualquer outro tipo de ReactNode é um ícone React
  return "react-icon";
};

export default function EmptyStateFallback({
  title,
  description,
  icon,
  iconType,
  iconImgBackground,
  illustrationSrc,
  illustrationAlt = "Ilustração de fallback",
  size = "medium",
  variant = "default",
  showCircularBackground,
  cta,
  className,
  circularBackgroundClassName,
  centered = true,
  role = "status",
  style,
  "aria-live": ariaLive = "polite",
}: EmptyStateFallbackProps) {
  const detectedIconType =
    iconType ?? (icon ? detectIconType(icon) : "react-icon");

  const useCircularBackground =
    typeof showCircularBackground === "boolean"
      ? showCircularBackground
      : !illustrationSrc && detectedIconType !== "emoji";

  const chosenIcon = icon ?? DEFAULT_ICON;

  const containerClass = clsx(
    styles.emptyState,
    styles[`emptyState--${size}`],
    styles[`emptyState--${variant}`],
    className,
    { [styles.emptyState__centered]: centered },
  );

  const iconWrapClass = clsx(
    styles.emptyState__iconWrap,
    styles[`emptyState__iconWrap--${detectedIconType}`],
    !useCircularBackground && styles["emptyState__iconWrap--noBg"],
    iconImgBackground && styles["emptyState__iconWrap--withImgBg"],
  );

  return (
    <div
      role={role}
      aria-live={ariaLive}
      className={containerClass}
      style={style}
    >
      <div className={styles.emptyState__visual}>
        {illustrationSrc ? (
          <div
            className={clsx(
              styles.emptyState__illustrationWrap,
              circularBackgroundClassName,
              !useCircularBackground &&
                styles["emptyState__illustrationWrap--noBg"],
            )}
            aria-hidden={false}
          >
            <img
              src={illustrationSrc}
              alt={illustrationAlt}
              className={styles.emptyState__illustration}
              width={1}
              height={1}
            />
          </div>
        ) : (
          <div
            className={iconWrapClass}
            aria-hidden="true"
            // background-image aplicado via style inline quando fornecido
            style={
              iconImgBackground
                ? { backgroundImage: `url(${iconImgBackground})` }
                : undefined
            }
          >
            {chosenIcon}
          </div>
        )}
      </div>

      <div className={styles.emptyState__content}>
        {title ? (
          <h3 className={styles.emptyState__title}>{title}</h3>
        ) : (
          <h3 className={styles.emptyState__title}>{DEFAULT_TITLE}</h3>
        )}

        {description ? (
          <p className={styles.emptyState__description}>{description}</p>
        ) : (
          <p className={styles.emptyState__description}>
            {DEFAULT_DESCRIPTION}
          </p>
        )}
      </div>

      {cta ? <div className={styles.emptyState__cta}>{cta}</div> : null}
    </div>
  );
}
