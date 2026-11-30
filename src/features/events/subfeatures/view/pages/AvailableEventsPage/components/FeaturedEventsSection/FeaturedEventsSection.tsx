import { LuStar } from "react-icons/lu";
import styles from "./FeaturedEventsSection.module.scss";
import type { FeaturedEventsSectionProps } from "./types";
import FeaturedEventsSlider from "../FeaturedEventsSlider";
import SkeletonFeaturedSlider from "../SkeletonFeaturedSlider";

const FeaturedEventsSection = ({
  items,
  onSelectEvent,
  onRequestJoin,
  autoPlayInterval,
  isLoading,
}: FeaturedEventsSectionProps) => {
  if (!isLoading && !items.length) return null;

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionLeft}>
          <LuStar className={styles.starIcon} />
          <h2 className={styles.sectionTitle}>Eventos em destaque</h2>
        </div>
      </div>

      {isLoading ? (
        <SkeletonFeaturedSlider />
      ) : (
        <FeaturedEventsSlider
          items={items}
          onSelectEvent={onSelectEvent}
          onRequestJoin={onRequestJoin}
          autoPlayInterval={autoPlayInterval}
        />
      )}
    </section>
  );
};

export default FeaturedEventsSection;