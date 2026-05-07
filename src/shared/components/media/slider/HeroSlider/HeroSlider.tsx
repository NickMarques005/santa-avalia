import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import styles from "./HeroSlider.module.scss";
import { useHeroSliderBehavior } from "./hooks/useHeroSliderBehavior";
import { HeroSliderProps } from "./types";
import { getCardTransform, getSlidePosition } from "./helpers/heroSliderPositions";
import {
  mascotEntryTransition,
  mascotEntryVariants,
  SPRING_CARD_ANIMATION,
} from "./constants/heroSliderAnimations";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const HeroSlider: React.FC<HeroSliderProps> = ({
  total,
  renderSlide,
  mascotImageUrl,
  getBackgroundUrl,
  autoPlayInterval,
  colorVariant = "dark",
  className,
}) => {
  const { index, isAnimating, goTo, goNext, goPrev, resetTimer } =
    useHeroSliderBehavior({ total, autoPlayInterval });

  const { isTabletDown } = useResponsive();

  const hasMascot = !!mascotImageUrl;

  const applyMascotOffset = hasMascot && !isTabletDown;

  const handleNav = (fn: () => void) => { fn(); resetTimer(); };

  return (
    <div className={`${styles.outerWrapper} ${styles[`variant-${colorVariant}`]}`}>
      <div
        className={`
          ${styles.root}
          ${hasMascot ? styles.hasMascot : ""}
          ${className ?? ""}
        `}
      >
        {/* Backgrounds absolutos atrás de tudo */}
        {getBackgroundUrl && (
          <AnimatePresence mode="wait">
            <motion.div
              key={`bg-${index}`}
              className={styles.bgImage}
              style={{ backgroundImage: `url(${getBackgroundUrl(index) ?? ""})` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
            />
          </AnimatePresence>
        )}
        <div className={styles.bgBase} />
        <div className={styles.bgGlow} />
        <div className={styles.bgNoise} aria-hidden="true" />

        <div className={styles.track}>
          {Array.from({ length: total }).map((_, i) => {
            const position = getSlidePosition(i, index, total);
            const transform = getCardTransform(position, applyMascotOffset);

            return (
              <motion.div
                key={i}
                className={`${styles.card} ${position === "active" ? styles.cardActive : styles.cardAdjacent}`}
                animate={{
                  x: transform.x,
                  scale: transform.scale,
                  opacity: transform.opacity,
                  zIndex: transform.zIndex,
                }}
                transition={{
                  x: SPRING_CARD_ANIMATION,
                  scale: { ...SPRING_CARD_ANIMATION, damping: 32 },
                  opacity: { duration: 0.26 },
                }}
                style={{ pointerEvents: transform.pointerEvents }}
                onClick={
                  position === "prev" ? () => handleNav(goPrev)
                  : position === "next" ? () => handleNav(goNext)
                  : undefined
                }
                aria-hidden={position === "hidden"}
                tabIndex={position === "hidden" ? -1 : 0}
              >
                {renderSlide({ index: i, position, isAnimating })}
              </motion.div>
            );
          })}
        </div>

        {hasMascot && (
          <motion.div
            className={styles.mascotWrapper}
            variants={mascotEntryVariants}
            initial="initial"
            animate="animate"
            style={{ transformOrigin: "bottom center" }}
            transition={mascotEntryTransition}
          >
            <img
              src={mascotImageUrl}
              alt=""
              aria-hidden="true"
              className={styles.mascotImage}
              draggable={false}
            />
          </motion.div>
        )}

        {total > 1 && (
          <div className={styles.controlsBar}>
            <div className={styles.controls}>
              <button
                className={styles.arrowBtn}
                onClick={() => handleNav(goPrev)}
                disabled={isAnimating}
                aria-label="Slide anterior"
              >
                <MdChevronLeft size={24} />
              </button>

              <div className={styles.dotsRow}>
                {Array.from({ length: total }).map((_, i) => (
                  <button
                    key={i}
                    className={`${styles.dotBtn} ${i === index ? styles.dotActive : ""}`}
                    onClick={() => { goTo(i, i > index ? 1 : -1); resetTimer(); }}
                    aria-label={`Ir para slide ${i + 1}`}
                  />
                ))}
              </div>

              <button
                className={styles.arrowBtn}
                onClick={() => handleNav(goNext)}
                disabled={isAnimating}
                aria-label="Próximo slide"
              >
                <MdChevronRight size={24} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSlider;