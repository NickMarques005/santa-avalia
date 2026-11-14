import React from "react";
import clsx from "clsx";
import styles from "./DefaultCountdownBanner.module.scss";
import { DefaultCountdownBannerProps } from "./types";

const pad = (value: number) => String(value).padStart(2, "0");

const DefaultCountdownBanner: React.FC<DefaultCountdownBannerProps> = ({
  tone = "brand",
  icon: Icon,
  eyebrow,
  title,
  description,
  countdown,
  illustrationSrc,
  className,
}) => {
  const units =
    countdown && !countdown.isFinished
      ? [
          { key: "days", value: String(countdown.days), label: countdown.days === 1 ? "dia" : "dias" },
          { key: "hours", value: pad(countdown.hours), label: "horas" },
          { key: "minutes", value: pad(countdown.minutes), label: "min" },
          { key: "seconds", value: pad(countdown.seconds), label: "seg" },
        ]
      : null;

  return (
    <div className={clsx(styles.root, className)}>
      <section className={clsx(styles.banner, styles[`tone-${tone}`])}>
        <div className={styles.content}>
          <div className={styles.text}>
            <span className={styles.eyebrow}>
              <Icon size={14} aria-hidden="true" />
              {eyebrow}
            </span>
            <h3 className={styles.title}>{title}</h3>
            {description && <p className={styles.description}>{description}</p>}
          </div>

          {units && (
            <div
              className={styles.countdown}
              role="timer"
              aria-label={units.map((u) => `${u.value} ${u.label}`).join(", ")}
            >
              {units.map((unit, index) => (
                <React.Fragment key={unit.key}>
                  {index > 0 && (
                    <span className={styles.separator} aria-hidden="true">
                      :
                    </span>
                  )}
                  <div className={styles.unit} aria-hidden="true">
                    <span className={styles.unitValue}>{unit.value}</span>
                    <span className={styles.unitLabel}>{unit.label}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        <div className={styles.illustration} aria-hidden="true">
          {illustrationSrc ? (
            <span
              className={styles.illustrationArt}
              style={
                {
                  "--cb-illustration": `url("${illustrationSrc}")`,
                } as React.CSSProperties
              }
            />
          ) : (
            <Icon className={styles.illustrationFallback} />
          )}
        </div>
      </section>
    </div>
  );
};

export default DefaultCountdownBanner;
