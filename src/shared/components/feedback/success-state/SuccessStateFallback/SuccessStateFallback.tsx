import { FiCheckCircle } from "react-icons/fi";
import clsx from "clsx";
import styles from "./SuccessStateFallback.module.scss";
import type { SuccessStateFallbackProps } from "./types";

const DEFAULT_TITLE = "Tudo pronto!";
const DEFAULT_DESCRIPTION = "Não há nada pendente no momento.";
const DEFAULT_ICON = <FiCheckCircle aria-hidden="true" />;

const detectIconType = (icon: React.ReactNode): "react-icon" | "emoji" | "custom" => {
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

  return "react-icon";
};

export default function SuccessStateFallback({
  title,
  description,
  icon,
  iconType,
  illustrationSrc,
  illustrationAlt = "Ilustração de sucesso",
  size = "medium",
  variant = "default",
  showCircularBackground,
  cta,
  className,
  centered = true,
  role = "status",
  "aria-live": ariaLive = "polite",
}: SuccessStateFallbackProps) {
  const detectedIconType = iconType ?? (icon ? detectIconType(icon) : "react-icon");

  const useCircularBackground =
    typeof showCircularBackground === "boolean"
      ? showCircularBackground
      : !illustrationSrc && detectedIconType !== "emoji";

  const chosenIcon = icon ?? DEFAULT_ICON;

  const containerClass = clsx(
    styles.successState,
    styles[`successState--${size}`],
    styles[`successState--${variant}`],
    className,
    { [styles.successState__centered]: centered }
  );

  const iconWrapClass = clsx(
    styles.successState__iconWrap,
    styles[`successState__iconWrap--${detectedIconType}`],
    !useCircularBackground && styles["successState__iconWrap--noBg"]
  );

  return (
    <div role={role} aria-live={ariaLive} className={containerClass}>
      <div className={styles.successState__visual}>
        {illustrationSrc ? (
          <div
            className={clsx(
              styles.successState__illustrationWrap,
              !useCircularBackground && styles["successState__illustrationWrap--noBg"]
            )}
            aria-hidden={false}
          >
            <img
              src={illustrationSrc}
              alt={illustrationAlt}
              className={styles.successState__illustration}
              width={1}
              height={1}
            />
          </div>
        ) : (
          <div className={iconWrapClass} aria-hidden="true">
            {chosenIcon}
          </div>
        )}
      </div>

      <div className={styles.successState__content}>
        {title ? (
          <h3 className={styles.successState__title}>{title}</h3>
        ) : (
          <h3 className={styles.successState__title}>{DEFAULT_TITLE}</h3>
        )}

        {description ? (
          <p className={styles.successState__description}>{description}</p>
        ) : (
          <p className={styles.successState__description}>{DEFAULT_DESCRIPTION}</p>
        )}
      </div>

      {cta ? <div className={styles.successState__cta}>{cta}</div> : null}
    </div>
  );
}