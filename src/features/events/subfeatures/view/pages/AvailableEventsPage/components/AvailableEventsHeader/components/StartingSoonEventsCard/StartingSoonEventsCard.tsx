import { LuClock } from "react-icons/lu";
import styles from "./StartingSoonEventsCard.module.scss";
import { formatDay, formatMonthShort } from "@/shared/utils/date/formatDate";
import type { StartingSoonEventsCardProps } from "./types";
import { SkeletonBox } from "@/shared/components/feedback/skeleton";

const MAX_THUMBNAILS = 2;

const StartingSoonEventsCard = ({
  data,
  isLoading = false,
  isActive,
  onClick,
}: StartingSoonEventsCardProps) => {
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
      aria-label="Filtrar por eventos começando em breve"
      onClick={isLoading ? undefined : onClick}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.leftGroup}>
        <div className={styles.topRow}>
          <span className={styles.iconWrap}>
            <LuClock size={15} />
          </span>
          <span className={styles.title}>Começando em breve</span>
        </div>

        <div className={styles.metricGroup}>
          {isLoading ? (
            <>
              <SkeletonBox
                width={44}
                height={30}
                radius={8}
                animationDelay="0.05s"
              />
              <SkeletonBox
                width={100}
                height={11}
                radius={4}
                animationDelay="0.1s"
              />
            </>
          ) : (
            <>
              <span className={styles.metricValue}>{data?.count ?? 0}</span>
              <span className={styles.metricLabel}>
                próximos {data?.windowDays ?? 30} dias
              </span>
            </>
          )}
        </div>
      </div>

      <div className={styles.thumbnailsRow}>
        {isLoading
          ? [0, 1].map((i) => (
              <div
                key={i}
                className={styles.thumbnailWrap}
                style={{ zIndex: 2 - i }}
              >
                <SkeletonBox
                  height="46px"
                  width="46px"
                  radius={10}
                  animationDelay={`${i * 0.1}s`}
                  style={{ border: "2px solid #eee" }}
                />
              </div>
            ))
          : thumbnails.map((thumb, index) => (
              <div
                key={thumb.id}
                className={styles.thumbnailWrap}
                style={{ zIndex: thumbnails.length - index }}
              >
                <div
                  className={styles.thumbnail}
                  style={{
                    backgroundImage: thumb.imageUrl
                      ? `url(${thumb.imageUrl})`
                      : undefined,
                  }}
                />
                <div className={styles.dateBadge}>
                  <span className={styles.dateDay}>
                    {formatDay(thumb.startDate)}
                  </span>
                  <span className={styles.dateMonth}>
                    {formatMonthShort(thumb.startDate)}
                  </span>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

export default StartingSoonEventsCard;
