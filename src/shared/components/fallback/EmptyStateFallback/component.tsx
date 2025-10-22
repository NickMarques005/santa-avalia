import { FiInbox } from "react-icons/fi";
import clsx from "clsx";
import styles from "./EmptyStateFallback.module.scss";
import type { EmptyStateFallbackProps } from "./types";

const DEFAULT_TITLE = "Nenhum item encontrado.";
const DEFAULT_DESCRIPTION = "Oops! Parece que não há nada aqui.";
const DEFAULT_ICON = <FiInbox aria-hidden="true" />;

export default function EmptyStateFallback({
  title,
  description,
  icon,
  illustrationSrc,
  illustrationAlt = "Ilustração de fallback",
  size = "medium",
  showCircularBackground,
  cta,
  className,
  centered = true,
  role = "status",
  "aria-live": ariaLive = "polite",
}: EmptyStateFallbackProps) {
  // Se tiver ilustração, por padrão não colocamos background circular
  const useCircularBackground = typeof showCircularBackground === "boolean"
    ? showCircularBackground
    : !illustrationSrc; // se há ilustração, default false; senão true

  const chosenIcon = icon ?? DEFAULT_ICON;

  const containerClass = clsx(
    styles.emptyState,
    styles[`emptyState--${size}`],
    className,
    { [styles.emptyState__centered]: centered }
  );

  return (
    <div role={role} aria-live={ariaLive} className={containerClass}>
      <div className={styles.emptyState__visual}>
        {illustrationSrc ? (
          <div
            className={clsx(
              styles.emptyState__illustrationWrap,
              !useCircularBackground && styles["emptyState__illustrationWrap--noBg"]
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
            className={clsx(
              styles.emptyState__iconWrap,
              !useCircularBackground && styles["emptyState__iconWrap--noBg"]
            )}
            aria-hidden="true"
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
          <p className={styles.emptyState__description}>{DEFAULT_DESCRIPTION}</p>
        )}
      </div>

      {cta ? <div className={styles.emptyState__cta}>{cta}</div> : null}
    </div>
  );
}