import { FC, useState } from "react";
import clsx from "clsx";
import Button from "@/shared/components/controls/toggle/button/Button";
import MessageDismissButton from "../MessageDismissButton";
import styles from "./CustomFeatureMessage.module.scss";
import type { CustomFeatureMessageProps } from "./types";

/** Mensagem dedicada a uma funcionalidade: ilustração opcional à esquerda, texto e um CTA que executa a ação. */
const CustomFeatureMessage: FC<CustomFeatureMessageProps> = ({
  title,
  description,
  illustrationSrc,
  illustrationAlt = "",
  illustrationTint,
  cta,
  dismissible = false,
  onDismiss,
  className,
}) => {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className={clsx(styles.container, className)}>
      {illustrationSrc &&
        (illustrationTint ? (
          <span
            className={clsx(styles.illustration, styles.illustrationTinted)}
            style={
              {
                "--illustration": `url(${illustrationSrc})`,
                "--illustration-tint": illustrationTint,
              } as React.CSSProperties
            }
            role={illustrationAlt ? "img" : undefined}
            aria-label={illustrationAlt || undefined}
            aria-hidden={illustrationAlt ? undefined : true}
          />
        ) : (
          <img src={illustrationSrc} alt={illustrationAlt} className={styles.illustration} loading="lazy" />
        ))}

      <div className={styles.body}>
        <div className={styles.texts}>
          <strong className={styles.title}>{title}</strong>
          {description && <p className={styles.description}>{description}</p>}
        </div>

        {cta && (
          <Button
            className={styles.cta}
            variant={cta.variant ?? "filled"}
            scheme={cta.scheme ?? "primary"}
            size="sm"
            leftIcon={cta.icon}
            loading={cta.loading}
            disabled={cta.disabled}
            onClick={cta.onClick}
          >
            {cta.label}
          </Button>
        )}
      </div>

      {dismissible && (
        <MessageDismissButton
          className={styles.dismiss}
          compact
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
        />
      )}
    </div>
  );
};

export default CustomFeatureMessage;
