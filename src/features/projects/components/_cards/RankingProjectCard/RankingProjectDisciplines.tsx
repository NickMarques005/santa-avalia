import React, { useLayoutEffect, useRef, useState } from "react";
import { LuGraduationCap } from "react-icons/lu";
import HoverOverflowListWrap from "@/shared/components/overlay/popover/HoverOverflowListWrap";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import type { PublicProjectRankingItem } from "@/features/projects/types/project.public.types";
import styles from "./RankingProjectCard.module.scss";

type Discipline = PublicProjectRankingItem["disciplines"][number];

interface RankingProjectDisciplinesProps {
  disciplines: Discipline[];
  projectName: string;
}

const Chip: React.FC<{ name: string }> = ({ name }) => (
  <span className={styles.discipline} title={name}>
    <LuGraduationCap className={styles.disciplineIcon} aria-hidden />
    <span className={styles.disciplineName}>{name}</span>
  </span>
);

const renderPopoverItem = (discipline: Discipline) => (
  <span className={styles.popoverItem}>
    <LuGraduationCap className={styles.disciplineIcon} aria-hidden />
    {discipline.name}
  </span>
);

const getKey = (discipline: Discipline) => discipline.id;

// Quantos chips cabem inteiros na linha, reservando o "+X" quando sobra algum (sempre mostra ao menos 1).
const countFitting = (widths: number[], available: number, gap: number, plusWidth: number) => {
  const total = widths.reduce((sum, width) => sum + width, 0) + gap * (widths.length - 1);
  if (total <= available) return widths.length;

  let used = plusWidth;
  let fit = 0;
  for (const width of widths) {
    if (used + width + gap > available) break;
    used += width + gap;
    fit += 1;
  }
  return Math.max(1, fit);
};

// Disciplinas do card numa linha só: as que cabem viram chips, o resto vai pro "+X" (hover/toque lista). No celular
// (2+ disciplinas) vira um único badge "X disciplinas" com a lista completa.
const RankingProjectDisciplines: React.FC<RankingProjectDisciplinesProps> = ({ disciplines, projectName }) => {
  const { isMobileLargeDown } = useResponsive();
  const rowRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(disciplines.length);

  const compact = isMobileLargeDown && disciplines.length > 1;

  useLayoutEffect(() => {
    const row = rowRef.current;
    const measure = measureRef.current;
    if (compact || !row || !measure) return;

    const compute = () => {
      const nodes = Array.from(measure.children) as HTMLElement[];
      const plus = nodes.pop();
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      setVisibleCount(
        countFitting(
          nodes.map((node) => node.offsetWidth),
          row.clientWidth,
          gap,
          plus?.offsetWidth ?? 0,
        ),
      );
    };

    compute();
    const observer = new ResizeObserver(compute);
    observer.observe(row);
    return () => observer.disconnect();
  }, [compact, disciplines]);

  if (disciplines.length === 0) return null;

  if (compact) {
    return (
      <div className={styles.disciplines}>
        <HoverOverflowListWrap
          items={disciplines}
          getKey={getKey}
          renderItem={renderPopoverItem}
          title="Disciplinas"
          className={styles.disciplineTrigger}
          ariaLabel={`Ver as ${disciplines.length} disciplinas de ${projectName}`}
        >
          <LuGraduationCap className={styles.disciplineIcon} aria-hidden />
          {disciplines.length} disciplinas
        </HoverOverflowListWrap>
      </div>
    );
  }

  const visible = disciplines.slice(0, visibleCount);
  const overflow = disciplines.slice(visibleCount);

  return (
    <div ref={rowRef} className={styles.disciplines}>
      {visible.map((discipline) => (
        <Chip key={discipline.id} name={discipline.name} />
      ))}

      {overflow.length > 0 && (
        <HoverOverflowListWrap
          items={overflow}
          getKey={getKey}
          renderItem={renderPopoverItem}
          title="Outras disciplinas"
          className={styles.disciplineMore}
          ariaLabel={`Mais ${overflow.length} disciplinas de ${projectName}`}
        >
          +{overflow.length}
        </HoverOverflowListWrap>
      )}

      {/* Régua invisível: mede todos os chips + um "+X" pra decidir quantos cabem. */}
      <div ref={measureRef} className={styles.disciplinesMeasure} aria-hidden>
        {disciplines.map((discipline) => (
          <Chip key={discipline.id} name={discipline.name} />
        ))}
        <span className={styles.disciplineMore}>+{disciplines.length}</span>
      </div>
    </div>
  );
};

export default RankingProjectDisciplines;
