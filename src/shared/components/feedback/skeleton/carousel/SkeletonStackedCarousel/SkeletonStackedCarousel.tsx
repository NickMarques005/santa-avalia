import React from "react";
import styles from "./SkeletonStackedCarousel.module.scss";

interface SkeletonStackedCarouselProps {
  cardWidth?: number;
  cardHeight?: number;
  stackCount?: number;
}

const SkeletonStackedCarousel: React.FC<SkeletonStackedCarouselProps> = ({
  cardWidth = 340,
  cardHeight = 420,
  stackCount = 2,
}) => {
  // Lê o viewport atual — mesmo critério do useCarouselAnimation
  const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
  const isMobile = vw < 640;
  const isTablet = vw >= 640 && vw < 1024;

  const activeOffset = isMobile
    ? -cardWidth / 2
    : isTablet
    ? -cardWidth * 0.8
    : -cardWidth * 1.2;

  const stackSpacing = isMobile
    ? cardWidth * 0.15
    : isTablet
    ? cardWidth * 0.22
    : cardWidth * 0.35;

  const scaleReduction = isMobile ? 0.1 : isTablet ? 0.07 : 0.05;
  const opacityReduction = isMobile ? 0.2 : isTablet ? 0.15 : 0.12;
  const dyFactor = isMobile ? 15 : isTablet ? 10 : 6;

  // Gera os cards laterais: distâncias positivas (direita) e negativas (esquerda)
  const sideDistances = Array.from({ length: stackCount }, (_, i) => i + 1);

  // Calcula transform para uma distância circular d
  const getTransform = (d: number) => {
    const abs = Math.abs(d);
    let tx: number;
    if (d === 0) {
      tx = activeOffset;
    } else if (d > 0) {
      // Cards à direita: mesma fórmula do hook
      tx = activeOffset + cardWidth * 0.6 + (abs - 1) * stackSpacing;
    } else {
      // Cards à esquerda
      tx = activeOffset - cardWidth * 0.9 - (abs - 1) * (stackSpacing * 0.8);
    }
    const scale = Math.max(0.7, 1 - abs * scaleReduction);
    const opacity = Math.max(0.25, 1 - abs * opacityReduction);
    const ty = abs * dyFactor;
    const zIndex = 10 - abs;
    return { tx, ty, scale, opacity, zIndex };
  };

  const wrapperHeight = cardHeight + 60;

  return (
    <div className={styles.wrapper} style={{ height: wrapperHeight }}>
      {/* Seta esquerda skeleton */}
      <div className={styles.arrowSkeleton} />

      <div className={styles.track}>
        {/* Cards à esquerda (distâncias negativas, renderizados atrás) */}
        {[...sideDistances].reverse().map((abs) => {
          const d = -abs;
          const { tx, ty, scale, opacity, zIndex } = getTransform(d);
          return (
            <div
              key={`left-${abs}`}
              className={styles.cardSkeleton}
              style={{
                width: cardWidth,
                height: cardHeight,
                transform: `translateX(${tx}px) translateY(${ty}px) scale(${scale})`,
                opacity,
                zIndex,
                animationDelay: `${abs * 0.2}s`,
              }}
            />
          );
        })}

        {/* Card ativo */}
        {(() => {
          const { tx, ty, zIndex } = getTransform(0);
          return (
            <div
              key="active"
              className={`${styles.cardSkeleton} ${styles.cardActive}`}
              style={{
                width: cardWidth,
                height: cardHeight,
                transform: `translateX(${tx}px) translateY(${ty}px)`,
                zIndex,
              }}
            >
              <div className={styles.cardInner}>
                <div className={styles.cardImageArea} />
                <div className={styles.rankBadge} />
                <div className={styles.cardContent}>
                  <div className={styles.lineWide} />
                  <div className={styles.lineMid} />
                  <div className={styles.lineShort} />
                  <div className={styles.gradeCircle} />
                </div>
              </div>
            </div>
          );
        })()}

        {/* Cards à direita (distâncias positivas) */}
        {sideDistances.map((abs) => {
          const d = abs;
          const { tx, ty, scale, opacity, zIndex } = getTransform(d);
          return (
            <div
              key={`right-${abs}`}
              className={styles.cardSkeleton}
              style={{
                width: cardWidth,
                height: cardHeight,
                transform: `translateX(${tx}px) translateY(${ty}px) scale(${scale})`,
                opacity,
                zIndex,
                animationDelay: `${abs * 0.15}s`,
              }}
            />
          );
        })}
      </div>

      {/* Seta direita skeleton */}
      <div className={`${styles.arrowSkeleton} ${styles.arrowRight}`} />

      {/* Dots skeleton */}
      <div className={styles.dotsRow}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`${styles.dot} ${i === 0 ? styles.dotActive : ""}`}
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
};

export default SkeletonStackedCarousel;