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
  DayCellContentArg,
  EventApi,
  EventClickArg,
  EventContentArg,
  EventHoveringArg,
  EventInput,
} from "@fullcalendar/core";
import { format, parseISO } from "date-fns";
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
import { EventPeriod } from "@/shared/types/features/period/period.types";
import {
  getPeriodSlotColor,
  getPeriodSlotDates,
  getPeriodSlotDurationLabel,
  getPeriodSlotRecurrenceLabel,
  periodSlotColorVars,
} from "@/features/events/helpers/periodSlotDisplay";

interface EventPeriodCalendarProps {
  period: EventPeriod;
  // Horário em destaque (hover no card): os demais ficam esmaecidos
  highlightSlotIdx?: number | null;
}

// Painel ancorado num elemento: um horário (hover/toque na pill) ou todos os
// horários do dia (clique no "+N").
interface PopoverState {
  slotIdxs: number[];
  date: string;
  anchor: DOMRect;
}

type MoreLinkClickArg = {
  date: Date;
  allSegs: { event: EventApi }[];
  jsEvent: UIEvent;
};

const isDayPanel = (p: PopoverState | null) => !!p && p.slotIdxs.length > 1;

const POPOVER_GAP = 8;
const VIEWPORT_MARGIN = 12;

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const formatMonthLabel = (date: Date) =>
  capitalize(format(date, "MMMM 'de' yyyy", { locale: ptBR }));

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
    getPeriodSlotDates(slot, period).forEach((date) => {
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
  highlightSlotIdx = null,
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
      const next = {
        slotIdxs: [props.slotIdx],
        date: props.date as string,
        anchor: el.getBoundingClientRect(),
      };
      // Hover não troca nem fecha o painel do dia — ele só sai por clique/Esc/scroll
      setPopover((p) => (isDayPanel(p) ? p : next));
    },
    [],
  );

  const handleMouseEnter = useCallback(
    (arg: EventHoveringArg) => openPopover(arg.el, arg.event.extendedProps),
    [openPopover],
  );

  const handleMouseLeave = useCallback(
    () => setPopover((p) => (isDayPanel(p) ? p : null)),
    [],
  );

  // "+N" abre o nosso painel do dia no lugar do popover do FullCalendar (que
  // ficava cortado pelo card e por cima do painel de hover).
  const handleMoreLinkClick = useCallback((arg: MoreLinkClickArg) => {
    const slotIdxs = arg.allSegs
      .map((s) => s.event.extendedProps.slotIdx)
      .filter((i): i is number => typeof i === "number");
    const link = (arg.jsEvent.target as HTMLElement | null)?.closest(
      "a, button",
    );
    if (slotIdxs.length && link) {
      setPopover({
        slotIdxs,
        date: format(arg.date, "yyyy-MM-dd"),
        anchor: link.getBoundingClientRect(),
      });
    }
    // Mesma view do calendário = nada muda; só evita o popover nativo
    return "dayGridMonth";
  }, []);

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
          className={[
            styles.eventPill,
            highlightSlotIdx !== null && highlightSlotIdx !== slotIdx
              ? styles.eventPillDimmed
              : "",
          ].join(" ")}
          style={periodSlotColorVars(getPeriodSlotColor(slotIdx))}
        >
          <span className={styles.eventTime}>{slot.startTime}</span>
          {slot.meta?.title && (
            <span className={styles.eventLabel}>{slot.meta.title}</span>
          )}
        </div>
      );
    },
    [period.slots, highlightSlotIdx],
  );

  // Dias excluídos do período inteiro (feriados etc.) ganham hachura
  const excludedDays = useMemo(
    () => new Set(period.excludedDates ?? []),
    [period.excludedDates],
  );
  const dayCellClassNames = useCallback(
    (arg: DayCellContentArg) =>
      excludedDays.has(format(arg.date, "yyyy-MM-dd"))
        ? [styles.excludedDay]
        : [],
    [excludedDays],
  );

  const api = () => calendarRef.current?.getApi();

  const popoverSlots = (popover?.slotIdxs ?? [])
    .map((idx) => ({ idx, slot: period.slots[idx] }))
    .filter((s) => !!s.slot);
  const popoverSlot = popoverSlots.length === 1 ? popoverSlots[0].slot : null;
  const popoverDuration = popoverSlot
    ? getPeriodSlotDurationLabel(popoverSlot.startTime, popoverSlot.endTime)
    : null;

  return (
    <div className={styles.root}>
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
            eventMouseLeave={handleMouseLeave}
            eventClick={handleEventClick}
            moreLinkClick={handleMoreLinkClick}
            dayCellClassNames={dayCellClassNames}
          />
        </div>
      </div>

      {popover &&
        popoverSlots.length > 0 &&
        createPortal(
          <div
            ref={popoverRef}
            role="tooltip"
            className={styles.popover}
            style={{
              ...(popoverSlot &&
                periodSlotColorVars(getPeriodSlotColor(popoverSlots[0].idx))),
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
                {popoverSlot
                  ? popoverSlot.meta?.title || "Horário sem título"
                  : `${popoverSlots.length} horários`}
              </span>
            </div>

            {popoverSlot ? (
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
                    {popoverSlot.recurrence === "single" ? (
                      <TbCalendarEvent size={14} />
                    ) : (
                      <TbRepeat size={14} />
                    )}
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
            ) : (
              <ul className={styles.dayList}>
                {popoverSlots.map(({ idx, slot }) => (
                  <li
                    key={slot.id}
                    className={styles.dayItem}
                    style={periodSlotColorVars(getPeriodSlotColor(idx))}
                  >
                    <span className={styles.dayItemTime}>
                      {slot.startTime} – {slot.endTime}
                    </span>
                    <span className={styles.dayItemTitle}>
                      {slot.meta?.title || "Horário sem título"}
                    </span>
                    {slot.meta?.location && (
                      <span className={styles.dayItemMeta}>
                        {slot.meta.isVirtual ? (
                          <TbVideo size={12} aria-hidden="true" />
                        ) : (
                          <TbMapPin size={12} aria-hidden="true" />
                        )}
                        {slot.meta.location}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
};

export default EventPeriodCalendar;
