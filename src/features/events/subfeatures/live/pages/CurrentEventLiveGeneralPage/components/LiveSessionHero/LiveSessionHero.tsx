import React from "react";
import { TbClock, TbMapPin } from "react-icons/tb";
import { useLiveSessionClock } from "@/features/events/subfeatures/live/hooks";
import images from "@/shared/utils/ui/images/images";
import {
  formatLiveClock,
  formatLiveClockTime,
  formatLiveTimeRange,
} from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import type { Occurrence } from "@/shared/types/common/period/period.types";
import styles from "./LiveSessionHero.module.scss";

interface LiveSessionHeroProps {
  // sessão em andamento; o estado sem sessão ao vivo fica em SessionIdleBanner
  occurrence: Occurrence;
}

const LiveSessionHero: React.FC<LiveSessionHeroProps> = ({ occurrence }) => {
  const { countdown, progress } = useLiveSessionClock(occurrence);

  const renderContent = () => {
    const meta = occurrence.meta;
    const percent = `${(progress * 100).toFixed(2)}%`;

    return (
      <>
        <div className={styles.top}>
          <div className={styles.identity}>
            <span className={styles.livePill}>
              <span className={styles.liveDot} aria-hidden="true" />
              Ao vivo
            </span>
            <h3 className={styles.title}>
              {meta?.title ?? "Sessão em andamento"}
            </h3>
            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                <TbClock size={16} aria-hidden="true" />
                {formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt)}
              </span>
              {(meta?.location || meta?.isVirtual) && (
                <span className={styles.metaItem}>
                  <TbMapPin size={16} aria-hidden="true" />
                  {meta.isVirtual ? "Online" : meta.location}
                </span>
              )}
            </div>
          </div>

          <div className={styles.clock}>
            <span className={styles.clockValue}>
              {formatLiveClock(countdown)}
            </span>
            <span className={styles.clockLabel}>tempo restante da sessão</span>
          </div>
        </div>

        <div className={styles.timeline}>
          <span className={styles.timelineEdge}>
            {formatLiveClockTime(occurrence.startsAt)}
          </span>
          <div
            className={styles.track}
            style={{ "--progress": percent } as React.CSSProperties}
            role="progressbar"
            aria-valuenow={Math.round(progress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Andamento da sessão"
          >
            <span className={styles.marker}>
              <span className={styles.markerLabel}>agora</span>
            </span>
          </div>
          <span className={styles.timelineEdge}>
            {formatLiveClockTime(occurrence.endsAt)}
          </span>
        </div>
      </>
    );
  };

  return (
    <header className={styles.hero}>
      <div className={styles.art} aria-hidden="true">
        <img
          src={images.event_images.illustrations.live_event_current_session_background_illustration}
          alt=""
          className={styles.artImage}
        />
      </div>
      <div className={styles.content}>{renderContent()}</div>
    </header>
  );
};

export default LiveSessionHero;
