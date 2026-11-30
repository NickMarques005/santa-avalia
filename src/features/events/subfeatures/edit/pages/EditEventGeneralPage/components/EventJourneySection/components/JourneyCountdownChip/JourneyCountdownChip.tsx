import React from "react";
import clsx from "clsx";
import { LuClock } from "react-icons/lu";
import styles from "./JourneyCountdownChip.module.scss";
import { JourneyCountdownChipProps } from "./types";
import useNow from "@/shared/hooks/time/now/useNow";
import { getJourneyCountdown } from "../../helpers/getJourneyCountdown";

// "Começa em 12 dias · 12/11/2026 às 08:00" — o relógio é local ao chip, então só
// ele re-renderiza a cada minuto.
const JourneyCountdownChip: React.FC<JourneyCountdownChipProps> = ({ event }) => {
  const now = useNow();
  const countdown = getJourneyCountdown(event, now);

  if (!countdown) return null;

  return (
    <div className={clsx(styles.chip, styles[`tone-${countdown.tone}`])}>
      <LuClock className={styles.icon} size={26} aria-hidden="true" />
      <div className={styles.text}>
        <span className={styles.title}>{countdown.title}</span>
        {countdown.subtitle && (
          <span className={styles.subtitle}>{countdown.subtitle}</span>
        )}
      </div>
    </div>
  );
};

export default JourneyCountdownChip;
