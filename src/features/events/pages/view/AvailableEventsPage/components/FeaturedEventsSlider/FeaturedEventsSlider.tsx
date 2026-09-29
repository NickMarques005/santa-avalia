import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import styles from "./FeaturedEventsSlider.module.scss";
import { useFeaturedSliderBehavior } from "../../hooks/useFeaturedSliderBehavior";
import type { FeaturedEventsSliderProps } from "./types";
import MainFeaturedSliderCard from "./components/MainFeaturedSliderCard/MainFeaturedSliderCard";
import MiniFeaturedSliderCard from "./components/MiniFeatureSliderCard";
import { FeaturedSliderCardSlot } from "../../types/featuredSlider.types";

const getSlotClassName = (slot: FeaturedSliderCardSlot): string => {
  switch (slot) {
    case "active":
      return styles.cardActive;
    case "next1":
      return styles.cardNext1;
    case "next2":
      return styles.cardNext2;
    case "next3":
      return styles.cardNext3;
    case "prev":
      return styles.cardPrev;
    case "hidden":
      return styles.cardHidden;
  }
};

const FeaturedEventsSlider = ({
  items,
  onSelectEvent,
  onRequestJoin,
  autoPlayInterval,
}: FeaturedEventsSliderProps) => {
  const total = items.length;

  const {
    activeIndex,
    animating,
    getSlot,
    goNext,
    goPrev,
    goTo,
    onMouseEnter,
    onMouseLeave,
  } = useFeaturedSliderBehavior({ total, autoPlayInterval });

  if (!total) return null;

  return (
    <div className={styles.sliderWrapper}>
      <div
        className={styles.sliderViewport}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className={styles.track}>
          {items.map((item, index) => {
            const slot = getSlot(index);
            const isClickable =
              slot === "next1" || slot === "next2" || slot === "next3";

            return (
              <div
                key={item.id}
                className={`${styles.card} ${getSlotClassName(slot)}`}
                onClick={
                  isClickable ? () => !animating && goTo(index) : undefined
                }
                aria-hidden={slot === "hidden" || slot === "prev"}
                role={isClickable ? "button" : undefined}
              >
                {slot === "active" ? (
                  <MainFeaturedSliderCard
                    item={item}
                    onEnter={onSelectEvent}
                    onRequestJoin={onRequestJoin}
                  />
                ) : (
                  <MiniFeaturedSliderCard item={item} />
                )}
              </div>
            );
          })}
        </div>

        {total > 1 && (
          <>
            <button
              className={styles.arrowPrev}
              onClick={goPrev}
              disabled={animating}
              aria-label="Evento anterior em destaque"
            >
              <LuChevronLeft size={20} />
            </button>
            <button
              className={styles.arrowNext}
              onClick={goNext}
              disabled={animating}
              aria-label="Próximo evento em destaque"
            >
              <LuChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className={styles.dotsRow}>
          {items.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`}
              onClick={() => goTo(index)}
              aria-label={`Evento em destaque ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FeaturedEventsSlider;
