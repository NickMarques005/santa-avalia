import React from "react";
import { LuChevronLeft, LuChevronRight, LuClockArrowUp } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import type { SessionCalendarStatus } from "../../types";
import { STATUS_LABEL } from "../../helpers/calendarFormat";
import SessionStatusIcon from "../SessionStatusIcon/SessionStatusIcon";
import styles from "./CalendarToolbar.module.scss";

const LEGEND: SessionCalendarStatus[] = ["finished", "live", "scheduled"];

interface CalendarToolbarProps {
  title: string;
  total: number;
  remaining: number;
  onPrev: () => void;
  onNext: () => void;
  // legenda da barra de prorrogacao
  hasExtension?: boolean;
  // omitido na lista de agenda, onde "Hoje" nao faz sentido
  onToday?: () => void;
}

const CalendarToolbar: React.FC<CalendarToolbarProps> = ({
  title,
  total,
  remaining,
  onPrev,
  onNext,
  hasExtension,
  onToday,
}) => (
  <div className={styles.toolbar}>
    <div className={styles.nav}>
      <Button
        scheme="neutral"
        variant="outline"
        size="sm"
        iconOnly
        leftIcon={LuChevronLeft}
        aria-label="Mês anterior"
        onClick={onPrev}
      />
      {onToday && (
        <Button scheme="neutral" variant="outline" size="sm" onClick={onToday}>
          Hoje
        </Button>
      )}
      <Button
        scheme="neutral"
        variant="outline"
        size="sm"
        iconOnly
        leftIcon={LuChevronRight}
        aria-label="Próximo mês"
        onClick={onNext}
      />
    </div>

    <h3 className={styles.title} aria-live="polite">
      {title}
    </h3>

    <div className={styles.right}>
      <ul className={styles.legend} aria-label="Legenda">
        {LEGEND.map((status) => (
          <li key={status} className={styles.legendItem}>
            <SessionStatusIcon status={status} size={16} />
            {STATUS_LABEL[status]}
          </li>
        ))}
        {hasExtension && (
          <li className={styles.legendItem}>
            <LuClockArrowUp size={16} className={styles.legendExtended} aria-hidden="true" />
            Prorrogado
          </li>
        )}
      </ul>
      <span className={styles.summary}>
        {total} {total === 1 ? "sessão" : "sessões"} · {remaining} {remaining === 1 ? "restante" : "restantes"}
      </span>
    </div>
  </div>
);

export default CalendarToolbar;
