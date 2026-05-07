import { FiInbox } from "react-icons/fi";
import clsx from "clsx";
import styles from "./EmptyStateFallback.module.scss";
import type { EmptyStateFallbackProps } from "./types";

const DEFAULT_TITLE = "Nenhum item encontrado.";
const DEFAULT_DESCRIPTION = "Oops! Parece que não há nada aqui.";
const DEFAULT_ICON = <FiInbox aria-hidden="true" />;

// Função para detectar o tipo de ícone
const detectIconType = (
  icon: React.ReactNode,
): "react-icon" | "emoji" | "custom" => {
  if (typeof icon === "string") {
    // Detecta emojis (caracteres Unicode de emoji)
    const emojiRegex = /[\p{Emoji}\p{Emoji_Presentation}]/u;
    return emojiRegex.test(icon) ? "emoji" : "custom";
  }

  // Verifica se é um elemento React com span contendo emoji
  if (
    icon &&
    typeof icon === "object" &&
    "type" in icon &&
    icon.type === "span"
  ) {
    return "emoji";
  }

  // Padrão para ícones de bibliotecas como react-icons
  return "react-icon";
};

export default function EmptyStateFallback({
  title,
  description,
  icon,
  iconType,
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
  "aria-live": ariaLive = "polite",
}: EmptyStateFallbackProps) {
  // Detecta o tipo de ícone automaticamente se não for especificado
  const detectedIconType =
    iconType ?? (icon ? detectIconType(icon) : "react-icon");

  // Se tiver ilustração, por padrão não colocamos background circular
  // Para emojis, também não usa background circular por padrão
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
  );

  return (
    <div role={role} aria-live={ariaLive} className={containerClass}>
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
          <div className={iconWrapClass} aria-hidden="true">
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
