import React, { useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import { TbCalendarDue, TbCalendarEvent, TbChevronLeft, TbChevronRight, TbChevronsLeft, TbChevronsRight } from "react-icons/tb";
import DashboardSectionHeader from "@/shared/components/layout/dashboard/DashboardSectionHeader";
import { useHorizontalScrollState } from "@/shared/components/media/slider/HorizontalScrollSlider/useHorizontalScrollState";
import LiveSessionCard from "../LiveSessionCard/LiveSessionCard";
import { formatSessionsDayTabDate } from "../../helpers/formatSessionsDayTabLabel.helper";
import type { SessionsDayBucket } from "../../helpers/groupOccurrenceGroupsByDay.helper";
import styles from "./LiveUpcomingSessionsRow.module.scss";

interface LiveUpcomingSessionsRowProps {
  days: SessionsDayBucket[];
  selectedDayIndex: number;
  onSelectDay: (index: number) => void;
}

const SCROLL_STEP_PX = 280;

// Prévia de um dia do evento, começando pelo vizinho do selecionado. As setas
// navegam só a prévia (rolam os cards e, no limite, andam um dia pra trás/pra
// frente por TODOS os dias, inclusive o selecionado) sem mexer na timeline
// acima — quem leva a timeline pro dia é o "Ver na timeline" (ou um card).
// Remontar com `key={selectedDayIndex}` reinicia a prévia no dia seguinte (ou
// no anterior, se for o último).
const LiveUpcomingSessionsRow: React.FC<LiveUpcomingSessionsRowProps> = ({
  days,
  selectedDayIndex,
  onSelectDay,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [previewIndex, setPreviewIndex] = useState(
    selectedDayIndex + 1 < days.length ? selectedDayIndex + 1 : selectedDayIndex - 1,
  );
  // Em qual ponta da prévia entrar ao trocar de dia: voltando, no fim dos cards.
  const entryEdgeRef = useRef<"start" | "end">("start");

  const day = days[previewIndex];
  const previousIndex = previewIndex > 0 ? previewIndex - 1 : undefined;
  const nextIndex = previewIndex < days.length - 1 ? previewIndex + 1 : undefined;

  const { canScrollLeft, canScrollRight } = useHorizontalScrollState(scrollRef, [day?.groups]);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = entryEdgeRef.current === "end" ? el.scrollWidth : 0;
  }, [previewIndex]);

  if (!day) return null;

  const title =
    previewIndex > selectedDayIndex
      ? "Próximas sessões"
      : previewIndex < selectedDayIndex
        ? "Sessões anteriores"
        : "Sessões em exibição";
  // Sem o que rolar, a seta troca o dia da prévia; sem dia pra trocar, some.
  const showLeft = canScrollLeft || previousIndex !== undefined;
  const showRight = canScrollRight || nextIndex !== undefined;

  const handleScroll = (direction: -1 | 1) => {
    const canScroll = direction === -1 ? canScrollLeft : canScrollRight;
    if (canScroll) {
      scrollRef.current?.scrollBy({ left: direction * SCROLL_STEP_PX, behavior: "smooth" });
      return;
    }
    const target = direction === -1 ? previousIndex : nextIndex;
    if (target === undefined) return;
    entryEdgeRef.current = direction === -1 ? "end" : "start";
    setPreviewIndex(target);
  };

  return (
    <div className={styles.wrapper}>
      <DashboardSectionHeader
        title={title}
        subtitle={`Prévia do Dia ${day.dayNumber} · ${formatSessionsDayTabDate(day)}`}
        iconSlot={
          <span className={styles.headIcon} aria-hidden="true">
            <TbCalendarDue size={22} />
          </span>
        }
        actionSlot={
          <button type="button" className={styles.viewAllButton} onClick={() => onSelectDay(previewIndex)}>
            Ver na timeline
            <TbChevronRight size={14} />
          </button>
        }
      />

      <div className={styles.scrollWrapper}>
        <button
          type="button"
          className={clsx(
            styles.scrollButton,
            !canScrollLeft && styles.scrollButtonSwitch,
            !showLeft && styles.scrollButtonHidden,
          )}
          aria-hidden={!showLeft}
          aria-label={canScrollLeft ? "Rolar para a esquerda" : "Ver o dia anterior"}
          disabled={!showLeft}
          onClick={() => handleScroll(-1)}
        >
          {canScrollLeft ? (
            <TbChevronLeft size={16} />
          ) : (
            <>
              <TbCalendarEvent size={16} />
              <TbChevronsLeft size={16} />
            </>
          )}
        </button>

        <div className={styles.scrollArea} ref={scrollRef}>
          {day.groups.map((group) => (
            <LiveSessionCard
              key={group.occurrence.id}
              group={group}
              variant="compact"
              className={styles.card}
              onClick={() => onSelectDay(previewIndex)}
            />
          ))}
        </div>

        <button
          type="button"
          className={clsx(
            styles.scrollButton,
            !canScrollRight && styles.scrollButtonSwitch,
            !showRight && styles.scrollButtonHidden,
          )}
          aria-hidden={!showRight}
          aria-label={canScrollRight ? "Rolar para a direita" : "Ver o próximo dia"}
          disabled={!showRight}
          onClick={() => handleScroll(1)}
        >
          {canScrollRight ? (
            <TbChevronRight size={16} />
          ) : (
            <>
              <TbCalendarEvent size={16} />
              <TbChevronsRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default LiveUpcomingSessionsRow;
