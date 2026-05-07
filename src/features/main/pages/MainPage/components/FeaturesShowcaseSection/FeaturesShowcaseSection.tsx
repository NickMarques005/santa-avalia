import { useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import styles from "./FeaturesShowcaseSection.module.scss";
import { useFeatureShowcaseCarousel } from "./hooks/useFeatureShowcaseCarousel";
import { paperCardItems } from "./constants/paperCardItems";
import CarouselControls from "./components/CarouselControls/CarouselControls";

const SLOT_CONFIG = {
  "-2": { x: "-195%", scale: 0.72, opacity: 0, rotateY: 35, z: -120 },
  "-1": { x: "-115%", scale: 0.82, opacity: 0.55, rotateY: 22, z: -60 },
  "0": { x: "0%", scale: 1, opacity: 1, rotateY: 0, z: 0 },
  "1": { x: "115%", scale: 0.82, opacity: 0.55, rotateY: -22, z: -60 },
  "2": { x: "195%", scale: 0.72, opacity: 0, rotateY: -35, z: -120 },
};

const getSlot = (i: number, selected: number, total: number) => {
  let offset = i - selected;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  const key = String(
    Math.max(-2, Math.min(2, offset)),
  ) as keyof typeof SLOT_CONFIG;
  return SLOT_CONFIG[key];
};

const DOT_COLORS = [
  "hsl(344, 72%, 55%)",
  "hsl(344, 82%, 53%)",
  "hsl(344, 79%, 48%)",
  "hsl(344, 100%, 39%)",
];

const FeaturesShowcaseSection = () => {
  const {
    selectedIndex,
    isTransitioning,
    isEntering,
    videoVisible,
    setVideoRef,
    handleSelect,
    goNext,
    goPrev,
  } = useFeatureShowcaseCarousel();

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.4 });
  const current = paperCardItems[selectedIndex];

  return (
    <section className={styles.section} ref={sectionRef}>
      <AnimatePresence>
        <motion.div
          key={selectedIndex}
          className={styles.ambientGlow}
          style={{
            background: `radial-gradient(ellipse at 50% 60%, ${current.accent}55, transparent 65%)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>

      {/* ── Stage 3D ── */}
      <motion.div
        className={styles.stage}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {paperCardItems.map((item, i) => {
          const slot = getSlot(i, selectedIndex, paperCardItems.length);
          const isCenter = i === selectedIndex;

          return (
            <motion.div
              key={i}
              className={`${styles.card} ${isCenter ? styles.cardActive : ""}`}
              animate={{
                x: slot.x,
                scale: slot.scale,
                opacity: slot.opacity,
                rotateY: slot.rotateY,
                z: slot.z,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 32,
                mass: 1,
              }}
              style={{
                zIndex: isCenter ? 20 : 10 - Math.abs(i - selectedIndex),
                pointerEvents: isEntering ? "none" : isCenter ? "none" : "auto",
              }}
              onClick={() => !isCenter && handleSelect(i)}
              onMouseEnter={() => !isCenter && handleSelect(i)}
            >
              <motion.video
                ref={(el) => setVideoRef(el, i)}
                className={styles.cardVideo}
                src={item.videoUrl}
                muted
                loop
                playsInline
                preload={i === selectedIndex ? "auto" : "metadata"}
                animate={{ opacity: videoVisible && isCenter ? 1 : 0.08 }}
                transition={{ duration: 0.7 }}
              />
              <div className={styles.cardOverlay} />
              {!isCenter && (
                <motion.span
                  className={styles.cardHint}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                >
                  {item.label}
                </motion.span>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        className={styles.controls}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        <button
          className={styles.arrowBtn}
          onClick={goPrev}
          disabled={isTransitioning || isEntering}
          aria-label="Anterior"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M13 4L7 10L13 16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className={styles.dots}>
          {paperCardItems.map((_, i) => (
            <motion.button
              key={i}
              className={styles.dot}
              onClick={() => handleSelect(i)}
              disabled={isTransitioning || isEntering}
              aria-label={`Slide ${i + 1}`}
              animate={{
                width: i === selectedIndex ? 28 : 8,
                background:
                  i === selectedIndex
                    ? DOT_COLORS[i]
                    : "rgba(255,255,255,0.22)",
              }}
              transition={{ duration: 0.35 }}
            />
          ))}
        </div>

        <button
          className={styles.arrowBtn}
          onClick={goNext}
          disabled={isTransitioning || isEntering}
          aria-label="Próximo"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M7 4L13 10L7 16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </motion.div>

      <motion.div
        className={styles.infoPanel}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <CarouselControls
          labels={paperCardItems.map((item) => item.label)}
          selectedIndex={selectedIndex}
          dotColors={DOT_COLORS}
          disabled={isTransitioning || isEntering}
          onSelect={handleSelect}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndex}
            className={styles.textBlock}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.38 }}
          >
            <h3
              className={styles.title}
              style={{ "--accent": current.accent } as React.CSSProperties}
            >
              {current.title}
            </h3>
            <p className={styles.description}>{current.description}</p>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default FeaturesShowcaseSection;
