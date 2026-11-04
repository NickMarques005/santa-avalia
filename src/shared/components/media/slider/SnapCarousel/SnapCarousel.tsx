import React, { Children, useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import styles from "./SnapCarousel.module.scss";
import type { SnapCarouselProps } from "./types";

const MAX_DOTS = 5;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Carrossel com CSS scroll-snap (sem dependencia e sem autoplay). Setas somem quando nao ha overflow e ficam
// desabilitadas nas pontas; setas esquerda/direita navegam quando a regiao tem foco.
// Cores via custom properties (--snap-carousel-*) para o consumidor tematizar sem mexer no componente.
const SnapCarousel: React.FC<SnapCarouselProps> = ({ label, title, perView, showCounter, showDots, children }) => {
  const trackRef = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const count = items.length;
  const [state, setState] = useState({ overflow: false, canPrev: false, canNext: false, index: 0 });

  const getItemStep = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const first = track.children[0] as HTMLElement | undefined;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first ? first.offsetWidth + gap : track.clientWidth;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const step = getItemStep();
    const next = {
      overflow: track.scrollWidth > track.clientWidth + 1,
      canPrev: track.scrollLeft > 1,
      canNext: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
      index: step > 0 ? Math.round(track.scrollLeft / step) : 0,
    };
    setState((prev) =>
      prev.overflow === next.overflow &&
      prev.canPrev === next.canPrev &&
      prev.canNext === next.canNext &&
      prev.index === next.index
        ? prev
        : next,
    );
  }, [getItemStep]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure, count]);

  const scrollByPage = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({
      left: direction * getItemStep() * perView,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    const target = track?.children[index] as HTMLElement | undefined;
    if (!track || !target) return;
    track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const showControls = state.overflow;

  return (
    <section
      className={styles.carousel}
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollByPage(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollByPage(1);
        }
      }}
    >
      <header className={styles.header}>
        <h4 className={styles.title}>{title}</h4>
        {showControls && (
          <div className={styles.controls}>
            {showCounter && (
              <span className={styles.counter} aria-live="polite">
                {Math.min(state.index + 1, count)}/{count}
              </span>
            )}
            <button
              type="button"
              className={styles.arrow}
              onClick={() => scrollByPage(-1)}
              disabled={!state.canPrev}
              aria-label="Anterior"
            >
              <LuChevronLeft size={14} />
            </button>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => scrollByPage(1)}
              disabled={!state.canNext}
              aria-label="Próximo"
            >
              <LuChevronRight size={14} />
            </button>
          </div>
        )}
      </header>

      <ul ref={trackRef} className={styles.track} style={{ "--per-view": perView } as React.CSSProperties} onScroll={measure}>
        {items.map((item, index) => (
          <li key={index} className={styles.slide}>
            {item}
          </li>
        ))}
      </ul>

      {showDots && showControls && count > 1 && count <= MAX_DOTS && (
        <div className={styles.dots}>
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              className={clsx(styles.dot, index === state.index && styles.dotActive)}
              onClick={() => scrollToIndex(index)}
              aria-label={`Ir para ${index + 1} de ${count}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default SnapCarousel;
