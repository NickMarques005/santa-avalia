// src/components/DefaultCountdownBanner/DefaultCountdownBanner.tsx
import React from "react";
import clsx from "clsx";
import styles from "./DefaultCountdownBanner.module.scss";
import { DefaultCountdownBannerProps } from "./types";
import { getCountdownParts, getCountdownMobileParts } from "@/shared/utils/countdown/computeCountdown";
import { FaClock } from "react-icons/fa6";
import { RiHourglassFill } from "react-icons/ri";
const DefaultCountdownBanner: React.FC<DefaultCountdownBannerProps> = ({
  countdown,
  mode = "none",
  className,
  isMobile = false
}) => {
  const parts = isMobile ? getCountdownMobileParts(countdown) : getCountdownParts(countdown);
  if (!countdown || !parts || parts === "Encerrado") {
    if (parts === "Encerrado") {
      return <div className={clsx(styles.countdownBanner, className)}>
          <div className={styles.bannerInfo}>
            <div className={styles.bannerIconContainer}>
              <FaClock size={28} color="#fff" />
            </div>
            <div className={styles.bannerTextContainer}>
              <h3 className={styles.bannerTitle}>Encerrado</h3>
            </div>
          </div>
        </div>;
    }
    return null;
  }
  const title = mode === "untilEnd" ? "Tempo restante" : "Vai começar em:";
  return <div className={clsx(styles.countdownBanner, className)}>
      <div className={styles.bannerInfo}>
        <div className={styles.bannerIconContainer}>
          <RiHourglassFill color="#fff" />
        </div>
        <div className={styles.bannerTextContainer}>
          <h3 className={styles.bannerTitle}>{title}</h3>
        </div>
      </div>

      <div className={styles.countdownGrid}>

        {isMobile && Array.isArray(parts) ? <div className={styles.timeUnit} role="group" aria-label={`Tempo: ${parts.map(p => p.value).join(" ")} (dias horas minutos segundos)`}>
            <div className={styles.mobileSequence}>
              {parts.map((part, index) => {
            const isDay = index === 0;
            const display = isDay ? String(part.value) : String(part.value).padStart(2, "0");
            return <div key={index} className={styles.mobileSegment} aria-hidden={false}>
                    <span className={styles.mobileValue}>{display}</span>
                    <span className={styles.mobileLabel}>{part.label}</span>
                  </div>;
          })}
            </div>
          </div> : Array.isArray(parts) && parts.map((part, index) => <div key={index} className={styles.timeUnit} role="group" aria-label={`${part.value} ${part.label}`}>
              <span className={styles.timeValue}>{part.value}</span>
              <span className={styles.timeLabel}>{part.label}</span>
            </div>)}
      </div>
    </div>;
};
export default DefaultCountdownBanner;