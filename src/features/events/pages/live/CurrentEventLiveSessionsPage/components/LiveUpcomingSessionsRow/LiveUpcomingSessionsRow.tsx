import React, { useRef } from "react";
import clsx from "clsx";
import { TbArrowRight, TbCalendarDue, TbChevronLeft, TbChevronRight } from "react-icons/tb";
import DashboardSectionHeader from "@/shared/components/layout/dashboard/DashboardSectionHeader";
import { useHorizontalScrollState } from "@/shared/components/media/slider/HorizontalScrollSlider/useHorizontalScrollState";
import LiveSessionCard from "../LiveSessionCard/LiveSessionCard";
import { formatSessionsDayTabDate } from "../../helpers/formatSessionsDayTabLabel.helper";
import type { SessionsDayBucket } from "../../helpers/groupOccurrenceGroupsByDay.helper";
import styles from "./LiveUpcomingSessionsRow.module.scss";

interface LiveUpcomingSessionsRowProps {
  day: SessionsDayBucket;
  dayIndex: number;
  onSelectDay: (index: number) => void;
}

const SCROLL_STEP_PX = 280;

// Prévia condensada do próximo dia com sessões — clicar num card (ou no link
// "Ver todas") leva pra aba desse dia na própria timeline acima, não abre
// nenhuma outra página.
const LiveUpcomingSessionsRow: React.FC<LiveUpcomingSessionsRowProps> = ({ day, dayIndex, onSelectDay }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  // Mesmo hook do HorizontalScrollSlider (usado em quase todo o projeto) —
  // o scroll nativo por baixo já cobre touch/trackpad; isso só alimenta os
  // botões pra quem usa mouse (sem viewport-width guessing).
  const { canScrollLeft, canScrollRight } = useHorizontalScrollState(scrollRef, [
    day.groups,
  ]);
  // Chegou no fim do preview desse dia: o botão de próxima vira o atalho
  // "ir pra esse dia" em vez de rolar mais (nada sobrando pra rolar).
  const isAtEnd = !canScrollRight;

  const scrollBy = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handleNextClick = () => {
    if (isAtEnd) {
      onSelectDay(dayIndex);
      return;
    }
    scrollBy(SCROLL_STEP_PX);
  };

  return (
    <div className={styles.wrapper}>
      <DashboardSectionHeader
        title="Próximas sessões"
        subtitle={`Prévia das sessões de ${formatSessionsDayTabDate(day)}`}
        iconSlot={
          <span className={styles.headIcon} aria-hidden="true">
            <TbCalendarDue size={22} />
          </span>
        }
        actionSlot={
          <button type="button" className={styles.viewAllButton} onClick={() => onSelectDay(dayIndex)}>
            Ver todas as sessões
            <TbChevronRight size={14} />
          </button>
        }
      />

      <div className={styles.scrollWrapper}>
        <button
          type="button"
          className={clsx(styles.scrollButton, !canScrollLeft && styles.scrollButtonHidden)}
          aria-hidden={!canScrollLeft}
          aria-label="Rolar para a esquerda"
          disabled={!canScrollLeft}
          onClick={() => scrollBy(-SCROLL_STEP_PX)}
        >
          <TbChevronLeft size={16} />
        </button>

        <div className={styles.scrollArea} ref={scrollRef}>
          {day.groups.map((group) => (
            <LiveSessionCard
              key={group.occurrence.id}
              group={group}
              variant="compact"
              className={styles.card}
              onClick={() => onSelectDay(dayIndex)}
            />
          ))}
        </div>

        <button
          type="button"
          className={clsx(styles.scrollButton, isAtEnd && styles.scrollButtonNext)}
          aria-label={isAtEnd ? `Ir para as sessões de ${formatSessionsDayTabDate(day)}` : "Rolar para a direita"}
          onClick={handleNextClick}
        >
          {isAtEnd ? <TbArrowRight size={16} /> : <TbChevronRight size={16} />}
        </button>
      </div>
    </div>
  );
};

export default LiveUpcomingSessionsRow;
