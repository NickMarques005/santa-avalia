import React, {
  useMemo,
  useRef,
  useState,
  useCallback,
  useEffect,
} from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import {
  DatesSetArg,
  EventInput,
  EventHoveringArg,
  EventContentArg,
} from "@fullcalendar/core";
import { eachDayOfInterval, parseISO, getDay, format } from "date-fns";
import { ptBR } from "date-fns/locale";
import styles from "./EventPeriodCalendar.module.scss";
import { TbCalendarEvent, TbClock, TbRepeat } from "react-icons/tb";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import {
  EventPeriod,
  EventPeriodSlot,
  SingleSlot,
  WeeklySlot,
} from "@/shared/types/features/period/period.types";

interface EventPeriodCalendarProps {
  period: EventPeriod;
}

const SLOT_COLORS = [
  { solid: "#e22948", tint: "rgba(226,41,72,0.11)", tintText: "#b91c3a" },
  { solid: "#4f46e5", tint: "rgba(79,70,229,0.11)", tintText: "#3730a3" },
  { solid: "#0284c7", tint: "rgba(2,132,199,0.11)", tintText: "#0369a1" },
  { solid: "#d97706", tint: "rgba(217,119,6,0.11)", tintText: "#b45309" },
  { solid: "#16a34a", tint: "rgba(22,163,74,0.11)", tintText: "#15803d" },
  { solid: "#9333ea", tint: "rgba(147,51,234,0.11)", tintText: "#7e22ce" },
  { solid: "#0891b2", tint: "rgba(8,145,178,0.11)", tintText: "#0e7490" },
  { solid: "#dc2626", tint: "rgba(220,38,38,0.11)", tintText: "#b91c1c" },
];

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  title: string;
  startTime: string;
  endTime: string;
  recurrence: string;
  date: string;
  color: (typeof SLOT_COLORS)[0];
}

const RECURRENCE_LABEL: Record<string, string> = {
  single: "Único",
  daily: "Diário",
  weekly: "Semanal",
};

const expandSlotToDates = (
  slot: EventPeriodSlot,
  periodStart: string,
  periodEnd: string,
  excludedDates: string[] = [],
): string[] => {
  const pStart = parseISO(periodStart);
  const pEnd = parseISO(periodEnd);
  const excluded = new Set(excludedDates);

  if (slot.recurrence === "single") {
    const s = slot as SingleSlot;
    if (!s.date) return [];
    return excluded.has(s.date) ? [] : [s.date];
  }

  const effectiveStart = slot.effectiveStartDate
    ? parseISO(slot.effectiveStartDate) > pStart
      ? parseISO(slot.effectiveStartDate)
      : pStart
    : pStart;

  const effectiveEnd = slot.effectiveEndDate
    ? parseISO(slot.effectiveEndDate) < pEnd
      ? parseISO(slot.effectiveEndDate)
      : pEnd
    : pEnd;

  const allDays = eachDayOfInterval({
    start: effectiveStart,
    end: effectiveEnd,
  });

  if (slot.recurrence === "daily") {
    const interval = slot.interval ?? 1;
    return allDays
      .filter((_, i) => i % interval === 0)
      .map((d) => format(d, "yyyy-MM-dd"))
      .filter((d) => !excluded.has(d));
  }

  if (slot.recurrence === "weekly") {
    const ws = slot as WeeklySlot;
    const weekdaySet = new Set(ws.weekdays ?? []);
    return allDays
      .filter((d) => weekdaySet.has(getDay(d)))
      .map((d) => format(d, "yyyy-MM-dd"))
      .filter((d) => !excluded.has(d));
  }

  return [];
};

const buildCalendarEvents = (period: EventPeriod): EventInput[] => {
  if (!period.startDate) return [];
  const periodEnd = period.endDate ?? period.startDate;
  const events: EventInput[] = [];

  // Background do período
  events.push({
    id: "period-bg",
    start: period.startDate,
    end: format(
      new Date(parseISO(periodEnd).getTime() + 86400000),
      "yyyy-MM-dd",
    ),
    display: "background",
    backgroundColor: "rgba(226,41,72,0.05)",
  });

  period.slots.forEach((slot, idx) => {
    const color = SLOT_COLORS[idx % SLOT_COLORS.length];
    const dates = expandSlotToDates(slot, period.startDate!, periodEnd, [
      ...(period.excludedDates ?? []),
      ...(slot.excludedDates ?? []),
    ]);

    dates.forEach((date) => {
      events.push({
        id: `${slot.id}-${date}`,
        title: slot.meta?.title ?? slot.startTime,
        start: `${date}T${slot.startTime}`,
        end: `${date}T${slot.endTime}`,
        backgroundColor: "transparent",
        borderColor: "transparent",
        extendedProps: {
          slotId: slot.id,
          slotIdx: idx,
          startTime: slot.startTime,
          endTime: slot.endTime,
          recurrence: slot.recurrence,
          interval: (slot as EventPeriodSlot & { interval?: number }).interval,
          solidColor: color.solid,
          tintColor: color.solid,
          tintText: color.tintText,
          slotTitle: slot.meta?.title ?? "",
          date,
        },
      });
    });
  });

  return events;
};

const TOOLTIP_OFFSET = 14;

const EventPeriodCalendar: React.FC<EventPeriodCalendarProps> = ({
  period,
}) => {
  const calendarRef = useRef<FullCalendar>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const [monthLabel, setMonthLabel] = useState<string>(() => {
    const d = period.startDate ? parseISO(period.startDate) : new Date();
    const label = format(d, "MMMM 'de' yyyy", { locale: ptBR });
    return label.charAt(0).toUpperCase() + label.slice(1);
  });

  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    title: "",
    startTime: "",
    endTime: "",
    recurrence: "",
    date: "",
    color: SLOT_COLORS[0],
  });

  const events = useMemo(() => buildCalendarEvents(period), [period]);

  const handleDatesSet = useCallback((arg: DatesSetArg) => {
    const mid = new Date((arg.start.getTime() + arg.end.getTime()) / 2);
    const label = format(mid, "MMMM 'de' yyyy", { locale: ptBR });
    setMonthLabel(label.charAt(0).toUpperCase() + label.slice(1));
  }, []);

  const calcTooltipPos = useCallback(
    (mouseX: number, mouseY: number): { x: number; y: number } => {
      const tw = tooltipRef.current?.offsetWidth ?? 230;
      const th = tooltipRef.current?.offsetHeight ?? 140;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let x = mouseX + TOOLTIP_OFFSET;
      let y = mouseY + TOOLTIP_OFFSET;

      if (x + tw > vw - 8) x = mouseX - tw - TOOLTIP_OFFSET;
      if (y + th > vh - 8) y = mouseY - th - TOOLTIP_OFFSET;

      return { x, y };
    },
    [],
  );

  const handleEventMouseEnter = useCallback(
    (arg: EventHoveringArg) => {
      const ep = arg.event.extendedProps;
      if (!ep.startTime) return;

      const rect = (arg.el as HTMLElement).getBoundingClientRect();
      const colorIdx = (ep.slotIdx as number) % SLOT_COLORS.length;
      const color = SLOT_COLORS[colorIdx];

      const recLabel =
        ep.recurrence === "daily" && ep.interval && ep.interval > 1
          ? `A cada ${ep.interval as number} dias`
          : (RECURRENCE_LABEL[ep.recurrence as string] ??
            String(ep.recurrence));

      const dateLabel = ep.date
        ? format(parseISO(ep.date as string), "dd 'de' MMMM", { locale: ptBR })
        : "";

      const pos = calcTooltipPos(rect.left + rect.width / 2, rect.top);

      setTooltip({
        visible: true,
        x: pos.x,
        y: pos.y,
        title:
          (ep.slotTitle as string) ||
          `${ep.startTime as string} – ${ep.endTime as string}`,
        startTime: ep.startTime as string,
        endTime: ep.endTime as string,
        recurrence: recLabel,
        date: dateLabel,
        color,
      });
    },
    [calcTooltipPos],
  );

  const handleEventMouseLeave = useCallback(() => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  useEffect(() => {
    const hide = () => setTooltip((prev) => ({ ...prev, visible: false }));
    window.addEventListener("scroll", hide, true);
    return () => window.removeEventListener("scroll", hide, true);
  }, []);

  // Renderização customizada do evento — dot + hora + título truncado
  const renderEventContent = useCallback((arg: EventContentArg) => {
    const ep = arg.event.extendedProps;
    if (!ep.startTime) return null; // background event

    const solid = ep.solidColor as string;
    const tint = ep.tintColor as string;
    const tintText = ep.tintText as string;
    const startTime = ep.startTime as string;
    const title = ep.slotTitle as string;

    return (
      <div className={styles.eventPill} style={{ backgroundColor: tint }}>
        <span className={styles.eventDot} style={{ backgroundColor: solid }} />
        <span className={styles.eventTime} style={{ color: tintText }}>
          {startTime}
        </span>
        {title && (
          <span className={styles.eventLabel} style={{ color: tintText }}>
            {title}
          </span>
        )}
      </div>
    );
  }, []);

  const handlePrev = () => calendarRef.current?.getApi().prev();
  const handleNext = () => calendarRef.current?.getApi().next();
  const handleToday = () => calendarRef.current?.getApi().today();

  const legendItems = period.slots.map((slot, idx) => {
    const color = SLOT_COLORS[idx % SLOT_COLORS.length];
    const recLabel =
      slot.recurrence === "single"
        ? "Único"
        : slot.recurrence === "daily"
          ? slot.interval && slot.interval > 1
            ? `A cada ${slot.interval} dias`
            : "Diário"
          : "Semanal";

    const effectiveStart = slot.effectiveStartDate ?? period.startDate ?? "";
    const effectiveEnd =
      slot.effectiveEndDate ?? period.endDate ?? period.startDate ?? "";
    const dateRange =
      effectiveStart && effectiveEnd && effectiveStart !== effectiveEnd
        ? `${format(parseISO(effectiveStart), "dd/MM")} – ${format(parseISO(effectiveEnd), "dd/MM")}`
        : effectiveStart
          ? format(parseISO(effectiveStart), "dd/MM/yyyy")
          : "";

    return { slot, color, recLabel, dateRange };
  });

  return (
    <>
      <div className={styles.calendarWrapper}>
        {/* Toolbar */}
        <div className={styles.toolbar}>
          <button
            className={styles.navBtn}
            onClick={handlePrev}
            type="button"
            aria-label="Mês anterior"
          >
            <MdChevronLeft size={18} />
          </button>
          <button
            className={styles.navBtn}
            onClick={handleNext}
            type="button"
            aria-label="Próximo mês"
          >
            <MdChevronRight size={18} />
          </button>
          <span className={styles.monthLabel}>{monthLabel}</span>
          <button
            className={styles.todayBtn}
            onClick={handleToday}
            type="button"
          >
            Hoje
          </button>
        </div>

        {/* Grid: calendário + legenda */}
        <div className={styles.calendarGrid}>
          <div className={styles.calendarInner}>
            <FullCalendar
              ref={calendarRef}
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              initialDate={period.startDate ?? undefined}
              events={events}
              locale="pt-br"
              headerToolbar={false}
              height="auto"
              dayMaxEvents={3}
              eventContent={renderEventContent}
              datesSet={handleDatesSet}
              eventMouseEnter={handleEventMouseEnter}
              eventMouseLeave={handleEventMouseLeave}
            />
          </div>

          {legendItems.length > 0 && (
            <div className={styles.legend}>
              <div className={styles.legendHeader}>
                <TbCalendarEvent size={13} className={styles.legendIcon} />
                <span className={styles.legendTitle}>Horários</span>
              </div>

              {legendItems.map(({ slot, color, recLabel, dateRange }) => (
                <div key={slot.id} className={styles.legendItem}>
                  <span
                    className={styles.legendColorBar}
                    style={{ background: color.solid }}
                  />
                  <div className={styles.legendText}>
                    <span className={styles.legendName}>
                      {slot.meta?.title || "Horário"}
                    </span>
                    <span className={styles.legendTime}>
                      {slot.startTime} – {slot.endTime}
                    </span>
                    <span className={styles.legendSub}>
                      {recLabel}
                      {dateRange ? ` · ${dateRange}` : ""}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {tooltip.visible && (
        <div
          ref={tooltipRef}
          className={styles.tooltip}
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <div className={styles.tooltipCard}>
            <div
              className={styles.tooltipAccent}
              style={{ background: tooltip.color.solid }}
            />
            <div className={styles.tooltipBody}>
              <div className={styles.tooltipTitle}>
                {tooltip.title || "Horário"}
              </div>
              <div className={styles.tooltipRow}>
                <TbClock size={13} className={styles.tooltipRowIcon} />
                <span className={styles.tooltipRowText}>
                  {tooltip.startTime} – {tooltip.endTime}
                </span>
              </div>
              {tooltip.date && (
                <div className={styles.tooltipRow}>
                  <TbCalendarEvent
                    size={13}
                    className={styles.tooltipRowIcon}
                  />
                  <span className={styles.tooltipRowText}>{tooltip.date}</span>
                </div>
              )}
              <div
                className={styles.tooltipBadge}
                style={{
                  background: tooltip.color.tint,
                  color: tooltip.color.tintText,
                }}
              >
                <TbRepeat size={10} />
                {tooltip.recurrence}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EventPeriodCalendar;
