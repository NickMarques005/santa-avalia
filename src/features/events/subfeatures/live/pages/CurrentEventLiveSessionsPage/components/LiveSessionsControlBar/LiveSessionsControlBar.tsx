import React from "react";
import clsx from "clsx";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { liveSessionsScopeOptions } from "../../constants/liveSessionsControls.options";
import {
  formatSessionsDayTabDate,
  formatSessionsDayTabLabel,
} from "../../helpers/formatSessionsDayTabLabel.helper";
import type { SessionsDayBucket } from "../../helpers/groupOccurrenceGroupsByDay.helper";
import type { LiveSessionsScope } from "../../types/liveSessions.types";
import styles from "./LiveSessionsControlBar.module.scss";

interface LiveSessionsControlBarProps {
  scope: LiveSessionsScope;
  onScopeChange: (scope: LiveSessionsScope) => void;
  // Some quando nenhuma sessão tem projeto designado (não há "minhas").
  showScope: boolean;
  days: SessionsDayBucket[];
  selectedDayIndex: number;
  onSelectDay: (index: number) => void;
  now: Date;
}

// Barra de controles da aba Sessões: escopo (Minhas/Todas) à esquerda, abas
// de dia à direita — cada dia é uma coluna de horários independente na
// timeline abaixo (ver LiveSessionsTimeline).
const LiveSessionsControlBar: React.FC<LiveSessionsControlBarProps> = ({
  scope,
  onScopeChange,
  showScope,
  days,
  selectedDayIndex,
  onSelectDay,
  now,
}) => {
  return (
    <div className={styles.wrapper}>
      {showScope && (
        <ToggleGroup
          options={liveSessionsScopeOptions}
          value={scope}
          onChange={onScopeChange}
        />
      )}

      {days.length > 0 && (
        <div className={styles.controlBarWrapper}>
          <HorizontalScrollSlider buttonVariant="ghost">
            <div
              className={styles.dayTabs}
              role="tablist"
              aria-label="Dia da sessão"
            >
              {days.map((day, index) => {
                const isActive = index === selectedDayIndex;
                return (
                  <button
                    key={day.dateKey}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={clsx(
                      styles.dayTab,
                      isActive && styles.dayTabActive,
                    )}
                    onClick={() => onSelectDay(index)}
                  >
                    <span className={styles.dayTabLabel}>
                      {formatSessionsDayTabLabel(day, now)}
                    </span>
                    <span className={styles.dayTabDate}>
                      {formatSessionsDayTabDate(day)}
                    </span>
                  </button>
                );
              })}
            </div>
          </HorizontalScrollSlider>
        </div>
      )}
    </div>
  );
};

export default LiveSessionsControlBar;
