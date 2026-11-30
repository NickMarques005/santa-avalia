import { LuZap } from "react-icons/lu";
import styles from "./InProgressEventsCard.module.scss";
import type { InProgressEventsCardProps } from "./types";
import { SkeletonBox } from "@/shared/components/feedback/skeleton";

const MAX_THUMBNAILS = 3;

const DarkSkeleton = ({
  width,
  height,
  radius = 6,
  delay,
}: {
  width: number | string;
  height: number | string;
  radius?: number;
  delay?: string;
}) => (
  <SkeletonBox
    width={width}
    height={height}
    radius={radius}
    animationDelay={delay}
    style={{ background: "rgba(255,255,255,0.18)" }}
  />
);

const InProgressEventsCard = ({
  data,
  isLoading = false,
  isActive,
  onClick,
}: InProgressEventsCardProps) => {
  const thumbnails = data?.thumbnails.slice(0, MAX_THUMBNAILS) ?? [];

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (isLoading) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      className={`${styles.card} ${isActive ? styles.cardActive : ""} ${isLoading ? styles.cardLoading : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-busy={isLoading}
      aria-label="Filtrar por eventos em andamento"
      onClick={isLoading ? undefined : onClick}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.topRow}>
        <div className={styles.titleGroup}>
          <span className={styles.iconWrap}>
            <LuZap size={15} />
          </span>
          <span className={styles.title}>Eventos em andamento</span>
        </div>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.metricGroup}>
          {isLoading ? (
            <>
              <DarkSkeleton width={44} height={30} radius={8} delay="0.05s" />
              <DarkSkeleton width={80} height={11} radius={4} delay="0.1s" />
            </>
          ) : (
            <>
              <span className={styles.metricValue}>{data?.count ?? 0}</span>
              <span className={styles.metricLabel}>ativos agora</span>
            </>
          )}
        </div>

        <div className={styles.thumbnailsRow}>
          {isLoading
            ? [0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`${styles.thumbnail} ${styles.thumbnailSkeleton}`}
                  style={{ zIndex: 3 - i, animationDelay: `${i * 0.12}s` }}
                />
              ))
            : thumbnails.map((thumb, index) => (
                <div
                  key={thumb.id}
                  className={styles.thumbnail}
                  style={{
                    backgroundImage: thumb.imageUrl
                      ? `url(${thumb.imageUrl})`
                      : undefined,
                    zIndex: thumbnails.length - index,
                  }}
                />
              ))}
        </div>
      </div>
    </div>
  );
};

export default InProgressEventsCard;
