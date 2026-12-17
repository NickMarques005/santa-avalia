import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import styles from "./ProjectsSlider.module.scss";

interface ProjectsSliderProps {
  label: string;
  children: React.ReactNode;
}

interface SliderState {
  page: number;
  pages: number;
  canPrev: boolean;
  canNext: boolean;
}

const EDGE = 2;

// Trilho com scroll-snap nativo (swipe/trackpad/teclado de graça); setas e dots andam uma "página" (a largura visível).
const ProjectsSlider: React.FC<ProjectsSliderProps> = ({ label, children }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<SliderState>({ page: 0, pages: 1, canPrev: false, canNext: false });

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    const maxScroll = scrollWidth - clientWidth;
    const pages = Math.max(1, Math.ceil(scrollWidth / clientWidth - 0.05));
    const atEnd = scrollLeft >= maxScroll - EDGE;
    setState({
      pages,
      page: atEnd ? pages - 1 : Math.min(pages - 1, Math.round(scrollLeft / clientWidth)),
      canPrev: scrollLeft > EDGE,
      canNext: !atEnd,
    });
  }, []);

  // Layout effect: mede antes da primeira pintura. Com useEffect o trilho nascia sem dots (pages: 1) e eles surgiam
  // um frame depois — a seção "pulava" de altura a cada troca de evento (o slider remonta por evento).
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    track.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", sync);
    };
  }, [sync]);

  const goTo = (page: number) => {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: page * track.clientWidth, behavior: "smooth" });
  };

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  };

  return (
    <div className={styles.slider}>
      <div
        className={clsx(styles.viewport, { [styles.fadeStart]: state.canPrev, [styles.fadeEnd]: state.canNext })}
      >
        <div ref={trackRef} className={styles.track} role="region" aria-label={label} tabIndex={0}>
          {React.Children.map(children, (child) => (
            <div className={styles.slide}>{child}</div>
          ))}
        </div>
      </div>

      {state.canPrev && (
        <button type="button" className={clsx(styles.arrow, styles.prev)} onClick={() => step(-1)} aria-label="Anteriores">
          <LuChevronLeft aria-hidden />
        </button>
      )}
      {state.canNext && (
        <button type="button" className={clsx(styles.arrow, styles.next)} onClick={() => step(1)} aria-label="Próximos">
          <LuChevronRight aria-hidden />
        </button>
      )}

      {state.pages > 1 && (
        <div className={styles.dots}>
          {Array.from({ length: state.pages }, (_, index) => (
            <button
              key={index}
              type="button"
              className={clsx(styles.dot, { [styles.dotActive]: index === state.page })}
              onClick={() => goTo(index)}
              aria-label={`Página ${index + 1} de ${state.pages}`}
              aria-current={index === state.page ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsSlider;
