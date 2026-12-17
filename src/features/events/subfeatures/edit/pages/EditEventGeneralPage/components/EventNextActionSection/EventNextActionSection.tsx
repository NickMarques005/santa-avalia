import React, { useId } from "react";
import clsx from "clsx";
import styles from "./EventNextActionSection.module.scss";
import { EventNextActionSectionProps } from "./types";
import Button from "@/shared/components/controls/toggle/button/Button";
import NextActionPendingList from "./components/NextActionPendingList";
import { NEXT_ACTION_BUTTON_SCHEME } from "./constants/nextActionTones.constants";
import { useEventNextAction } from "./hooks/useEventNextAction";

const EventNextActionSection: React.FC<EventNextActionSectionProps> = ({
  event,
}) => {
  const titleId = useId();
  const {
    eyebrow = "Próxima ação",
    icon: Icon,
    tone,
    title,
    description,
    highlights,
    cta,
    pendingsTitle,
    pendings,
  } = useEventNextAction(event);

  return (
    <section
      className={clsx(styles.section, styles[`tone-${tone}`])}
      aria-labelledby={titleId}
    >
      <div className={styles.infoWrapper}>
        <div className={styles.header}>
          <span className={styles.icon} aria-hidden="true">
            <Icon size={26} />
          </span>
          <div className={styles.titleWrapper}>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h3 id={titleId} className={styles.title}>
              {title}
            </h3>
          </div>
        </div>
        <p className={styles.description}>{description}</p>
      </div>

      {highlights.length > 0 && (
        <ul className={styles.highlights}>
          {highlights.map(({ id, icon: HighlightIcon, label, value }) => (
            <li key={id} className={styles.highlight}>
              <span className={styles.highlightIcon} aria-hidden="true">
                <HighlightIcon size={16} />
              </span>
              <span className={styles.highlightLabel}>{label}</span>
              <span className={styles.highlightValue} title={value}>
                {value}
              </span>
            </li>
          ))}
        </ul>
      )}

      {pendings.length > 0 && (
        <NextActionPendingList title={pendingsTitle} pendings={pendings} />
      )}

      {cta && (
        <div className={styles.cta} title={cta.disabled ? cta.disabledReason : undefined}>
          <Button
            variant="filled"
            scheme={NEXT_ACTION_BUTTON_SCHEME[tone]}
            radius="rounded"
            width="100%"
            leftIcon={cta.icon}
            loading={cta.loading}
            disabled={cta.disabled}
            onClick={cta.onClick}
          >
            {cta.label}
          </Button>
        </div>
      )}
    </section>
  );
};

export default EventNextActionSection;
