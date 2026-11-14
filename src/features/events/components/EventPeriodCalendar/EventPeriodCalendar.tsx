import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import {
  DatesSetArg,
  EventClickArg,
  EventContentArg,
  EventHoveringArg,
  EventInput,
} from "@fullcalendar/core";
import { eachDayOfInterval, format, getDay, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  TbCalendarEvent,
  TbClock,
  TbMapPin,
  TbRepeat,
  TbVideo,
} from "react-icons/tb";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import styles from "./EventPeriodCalendar.module.scss";
import {
  EventPeriod,
  EventPeriodSlot,
} from "@/shared/types/features/period/period.types";
import {
  getPeriodSlotColor,
  getPeriodSlotDurationLabel,
  getPeriodSlotRecurrenceLabel,
  periodSlotColorVars,
} from "@/features/events/helpers/periodSlotDisplay";

interface EventPeriodCalendarProps {
  period: EventPeriod;
}

// Horário em foco no painel: qual slot, em qual dia, ancorado em qual elemento
interface PopoverState {
  slotIdx: number;
  date: string;
  anchor: DOMRect;
}

const POPOVER_GAP = 8;
const VIEWPORT_MARGIN = 12;

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const formatMonthLabel = (date: Date) =>
  capitalize(format(date, "MMMM 'de' yyyy", { locale: ptBR }));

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
    if (!slot.date) return [];
    return excluded.has(slot.date) ? [] : [slot.date];
  }

  const slotStart = slot.effectiveStartDate
    ? parseISO(slot.effectiveStartDate)
    : null;
  const slotEnd = slot.effectiveEndDate
    ? parseISO(slot.effectiveEndDate)
    : null;
  const start = slotStart && slotStart > pStart ? slotStart : pStart;
  const end = slotEnd && slotEnd < pEnd ? slotEnd : pEnd;
  if (start > end) return [];

  const allDays = eachDayOfInterval({ start, end });

  const days =
    slot.recurrence === "daily"
      ? allDays.filter((_, i) => i % (slot.interval ?? 1) === 0)
      : allDays.filter((d) => new Set(slot.weekdays ?? []).has(getDay(d)));

  return days
    .map((d) => format(d, "yyyy-MM-dd"))
    .filter((d) => !excluded.has(d));
};

const buildCalendarEvents = (period: EventPeriod): EventInput[] => {
  if (!period.startDate) return [];
  const periodEnd = period.endDate ?? period.startDate;
  const events: EventInput[] = [
    // Faixa de fundo marcando os dias do período
    {
      id: "period-bg",
      start: period.startDate,
      end: format(
        new Date(parseISO(periodEnd).getTime() + 86400000),
        "yyyy-MM-dd",
      ),
      display: "background",
      backgroundColor: "rgba(195,20,50,0.045)",
    },
  ];

  period.slots.forEach((slot, idx) => {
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
        extendedProps: { slotIdx: idx, date },
      });
    });
  });

  return events;
};

// Posiciona o painel acima do horário (ou abaixo, se não couber), centralizado e
// sempre dentro da viewport.
function placePopover(anchor: DOMRect, width: number, height: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const left = Math.min(
    Math.max(anchor.left + anchor.width / 2 - width / 2, VIEWPORT_MARGIN),
    vw - width - VIEWPORT_MARGIN,
  );
  const above = anchor.top - height - POPOVER_GAP;
  const top =
    above >= VIEWPORT_MARGIN || anchor.bottom + height + POPOVER_GAP > vh
      ? Math.max(above, VIEWPORT_MARGIN)
      : anchor.bottom + POPOVER_GAP;
  return { left, top };
}

const EventPeriodCalendar: React.FC<EventPeriodCalendarProps> = ({
  period,
}) => {
  const calendarRef = useRef<FullCalendar>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const [monthLabel, setMonthLabel] = useState(() =>
    formatMonthLabel(
      period.startDate ? parseISO(period.startDate) : new Date(),
    ),
  );
  const [popover, setPopover] = useState<PopoverState | null>(null);
  const [position, setPosition] = useState<{
    left: number;
    top: number;
  } | null>(null);

  const events = useMemo(() => buildCalendarEvents(period), [period]);

  const handleDatesSet = useCallback((arg: DatesSetArg) => {
    setMonthLabel(
      formatMonthLabel(new Date((arg.start.getTime() + arg.end.getTime()) / 2)),
    );
  }, []);

  const openPopover = useCallback(
    (el: HTMLElement, props: Record<string, unknown>) => {
      if (typeof props.slotIdx !== "number") return; // evento de fundo
      setPopover({
        slotIdx: props.slotIdx,
        date: props.date as string,
        anchor: el.getBoundingClientRect(),
      });
    },
    [],
  );

  const handleMouseEnter = useCallback(
    (arg: EventHoveringArg) => openPopover(arg.el, arg.event.extendedProps),
    [openPopover],
  );

  // Toque/teclado: no celular não existe hover, então o clique abre/fecha o painel
  const handleEventClick = useCallback(
    (arg: EventClickArg) => {
      arg.jsEvent.preventDefault();
      openPopover(arg.el, arg.event.extendedProps);
    },
    [openPopover],
  );

  const closePopover = useCallback(() => setPopover(null), []);

  // Mede o painel antes da pintura e só então posiciona (sem "pulo")
  useLayoutEffect(() => {
    if (!popover || !popoverRef.current) {
      setPosition(null);
      return;
    }
    const { offsetWidth, offsetHeight } = popoverRef.current;
    setPosition(placePopover(popover.anchor, offsetWidth, offsetHeight));
  }, [popover]);

  useEffect(() => {
    if (!popover) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closePopover();
    window.addEventListener("scroll", closePopover, true);
    window.addEventListener("resize", closePopover);
    window.addEventListener("keydown", onKey);
    // Toque fora fecha (no celular não há mouseleave)
    window.addEventListener("pointerdown", closePopover);
    return () => {
      window.removeEventListener("pointerdown", closePopover);
      window.removeEventListener("scroll", closePopover, true);
      window.removeEventListener("resize", closePopover);
      window.removeEventListener("keydown", onKey);
    };
  }, [popover, closePopover]);

  const renderEventContent = useCallback(
    (arg: EventContentArg) => {
      const { slotIdx } = arg.event.extendedProps;
      if (typeof slotIdx !== "number") return null;
      const slot = period.slots[slotIdx];
      if (!slot) return null;

      return (
        <div
          className={styles.eventPill}
          style={periodSlotColorVars(getPeriodSlotColor(slotIdx))}
        >
          <span className={styles.eventTime}>{slot.startTime}</span>
          {slot.meta?.title && (
            <span className={styles.eventLabel}>{slot.meta.title}</span>
          )}
        </div>
      );
    },
    [period.slots],
  );

  const api = () => calendarRef.current?.getApi();

  const popoverSlot = popover ? period.slots[popover.slotIdx] : null;
  const popoverDuration = popoverSlot
    ? getPeriodSlotDurationLabel(popoverSlot.startTime, popoverSlot.endTime)
    : null;

  return (
    <div className={styles.root}>
      <div className={styles.layout}>
        <div className={styles.calendarCol}>
          <div className={styles.toolbar}>
            <span className={styles.monthLabel}>{monthLabel}</span>
            <div className={styles.navGroup}>
              <button
                className={styles.todayBtn}
                onClick={() => api()?.gotoDate(period.startDate ?? new Date())}
                type="button"
              >
                Início do evento
              </button>
              <button
                className={styles.todayBtn}
                onClick={() => api()?.today()}
                type="button"
              >
                Hoje
              </button>
              <button
                className={styles.navBtn}
                onClick={() => api()?.prev()}
                type="button"
                aria-label="Mês anterior"
              >
                <MdChevronLeft size={18} />
              </button>
              <button
                className={styles.navBtn}
                onClick={() => api()?.next()}
                type="button"
                aria-label="Próximo mês"
              >
                <MdChevronRight size={18} />
              </button>
            </div>
          </div>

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
              fixedWeekCount={false}
              dayMaxEvents={2}
              moreLinkContent={(arg) => `+${arg.num}`}
              eventContent={renderEventContent}
              datesSet={handleDatesSet}
              eventMouseEnter={handleMouseEnter}
              eventMouseLeave={closePopover}
              eventClick={handleEventClick}
            />
          </div>
        </div>

        {period.slots.length > 0 && (
          <aside className={styles.legend} aria-label="Horários do calendário">
            <div className={styles.legendTitle}>
              <TbCalendarEvent size={16} aria-hidden="true" />
              <span>Horários</span>
            </div>
            <ul className={styles.legendList}>
              {period.slots.map((slot, idx) => (
                <li
                  key={slot.id}
                  className={styles.legendItem}
                  style={periodSlotColorVars(getPeriodSlotColor(idx))}
                >
                  <span className={styles.legendSwatch} aria-hidden="true">
                    <TbClock size={14} />
                  </span>
                  <div className={styles.legendBody}>
                    <span className={styles.legendName}>
                      {slot.meta?.title || "Horário"}
                    </span>
                    <span className={styles.legendTime}>
                      {slot.startTime} – {slot.endTime}
                    </span>
                    <span className={styles.legendRecurrence}>
                      <TbRepeat size={11} aria-hidden="true" />
                      {getPeriodSlotRecurrenceLabel(slot)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      {popover &&
        popoverSlot &&
        createPortal(
          <div
            ref={popoverRef}
            role="tooltip"
            className={styles.popover}
            style={{
              ...periodSlotColorVars(getPeriodSlotColor(popover.slotIdx)),
              left: position?.left ?? -9999,
              top: position?.top ?? -9999,
              visibility: position ? "visible" : "hidden",
            }}
          >
            <div className={styles.popoverHeader}>
              <span className={styles.popoverDate}>
                {capitalize(
                  format(parseISO(popover.date), "EEEE, d 'de' MMMM", {
                    locale: ptBR,
                  }),
                )}
              </span>
              <span className={styles.popoverTitle}>
                {popoverSlot.meta?.title || "Horário sem título"}
              </span>
            </div>

            <div className={styles.popoverBody}>
              <div className={styles.popoverRow}>
                <span className={styles.popoverIcon}>
                  <TbClock size={14} />
                </span>
                <span>
                  <strong>
                    {popoverSlot.startTime} – {popoverSlot.endTime}
                  </strong>
                  {popoverDuration && ` · ${popoverDuration}`}
                </span>
              </div>

              <div className={styles.popoverRow}>
                <span className={styles.popoverIcon}>
                  <TbRepeat size={14} />
                </span>
                <span>{getPeriodSlotRecurrenceLabel(popoverSlot)}</span>
              </div>

              {popoverSlot.meta?.location && (
                <div className={styles.popoverRow}>
                  <span className={styles.popoverIcon}>
                    {popoverSlot.meta.isVirtual ? (
                      <TbVideo size={14} />
                    ) : (
                      <TbMapPin size={14} />
                    )}
                  </span>
                  <span>
                    {popoverSlot.meta.location}
                    {popoverSlot.meta.isVirtual && " (online)"}
                  </span>
                </div>
              )}

              {popoverSlot.meta?.description && (
                <p className={styles.popoverDescription}>
                  {popoverSlot.meta.description}
                </p>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default EventPeriodCalendar;
