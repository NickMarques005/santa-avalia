import React, { useLayoutEffect, useRef, useState } from "react";
import { LuGraduationCap } from "react-icons/lu";
import type { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import HoverOverflowListWrap from "@/shared/components/overlay/popover/HoverOverflowListWrap";
import LiveProjectDisciplineBadge from "@/features/events/components/_cards/LiveEventProjectCard/components/LiveProjectDisciplineBadge/LiveProjectDisciplineBadge";
import styles from "./LiveEventDisciplinePills.module.scss";

const MAX_ROWS = 2;

interface LiveEventDisciplinePillsProps {
  disciplines: DisciplineItem[];
  // contagem real — pode passar da prévia carregada
  total: number;
}

// `measure`: cópia invisível só para medir larguras — sem <img>, não baixa o avatar duas vezes.
const DisciplinePill: React.FC<{ discipline: DisciplineItem; measure?: boolean }> = ({ discipline, measure }) => (
  <div className={styles.pill} data-pill title={discipline.name}>
    {measure || !discipline.avatarUrl ? (
      <span className={styles.avatarFallback}>{!measure && <LuGraduationCap size={16} />}</span>
    ) : (
      <img src={discipline.avatarUrl} alt="" className={styles.avatar} />
    )}
    <span className={styles.text}>
      <span className={styles.name}>{discipline.name}</span>
      {discipline.description && <span className={styles.description}>{discipline.description}</span>}
    </span>
  </div>
);

// Maior k tal que os k primeiros pills (+ o chip "+X" quando sobra algum) cabem em MAX_ROWS linhas.
function countVisible(widths: number[], moreWidth: number, containerWidth: number, gap: number, total: number) {
  const fits = (k: number) => {
    const sizes = k < total ? [...widths.slice(0, k), moreWidth] : widths;
    let rows = 1;
    let x = 0;
    for (const w of sizes) {
      if (x > 0 && x + gap + w > containerWidth) {
        rows += 1;
        x = w;
      } else {
        x += (x > 0 ? gap : 0) + w;
      }
    }
    return rows <= MAX_ROWS;
  };

  for (let k = widths.length; k > 0; k -= 1) if (fits(k)) return k;
  return 1;
}

const LiveEventDisciplinePills: React.FC<LiveEventDisciplinePillsProps> = ({ disciplines, total }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(disciplines.length);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const measurer = measureRef.current;
    if (!root || !measurer) return;

    const update = () => {
      const widths = Array.from(measurer.querySelectorAll<HTMLElement>("[data-pill]")).map(
        (el) => el.getBoundingClientRect().width,
      );
      const moreWidth = measurer.querySelector<HTMLElement>("[data-more]")?.getBoundingClientRect().width ?? 0;
      const gap = parseFloat(getComputedStyle(measurer).columnGap) || 0;
      setVisibleCount(countVisible(widths, moreWidth, root.clientWidth, gap, total));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(root);
    return () => observer.disconnect();
  }, [disciplines, total]);

  const visible = disciplines.slice(0, visibleCount);
  const hidden = disciplines.slice(visibleCount);
  const hiddenCount = total - visible.length;

  return (
    <div ref={rootRef} className={styles.root}>
      <div className={styles.list}>
        {visible.map((discipline) => (
          <DisciplinePill key={discipline.id} discipline={discipline} />
        ))}

        {hiddenCount > 0 && (
          <HoverOverflowListWrap
            items={hidden}
            getKey={(discipline) => discipline.id}
            renderItem={(discipline) => <LiveProjectDisciplineBadge discipline={discipline} variant="plain" />}
            title="Outras disciplinas"
            className={styles.more}
            ariaLabel={`Mais ${hiddenCount} disciplinas`}
          >
            +{hiddenCount}
          </HoverOverflowListWrap>
        )}
      </div>

      <div ref={measureRef} className={styles.measurer} aria-hidden="true">
        {disciplines.map((discipline) => (
          <DisciplinePill key={discipline.id} discipline={discipline} measure />
        ))}
        <span className={styles.more} data-more>
          +{total}
        </span>
      </div>
    </div>
  );
};

export default LiveEventDisciplinePills;
