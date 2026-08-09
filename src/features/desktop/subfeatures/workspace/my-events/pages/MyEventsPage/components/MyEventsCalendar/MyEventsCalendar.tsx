import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { EventContentArg, DatesSetArg, EventInput } from "@fullcalendar/core";
import ptBrLocale from "@fullcalendar/core/locales/pt-br";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  LuCalendarDays,
  LuChevronLeft,
  LuChevronRight,
  LuPencil,
  LuClock,
} from "react-icons/lu";
import { CalendarEventItem } from "@/features/events/types/event.item.types";
import styles from "./MyEventsCalendar.module.scss";
import CalendarEventPreview from "./components/CalendarEventPreview";
import { MyEventsCalendarProps } from "./types";
import EventPillsRow from "../EventPillsRow";
import MyEventsAwaitingDateGrid from "../MyEventsAwaitingDateGrid";
import MuiMonthYearPicker from "@/shared/mui/components/picker/MuiMonthYearPicker";
import {
  formatDateCustom,
  parseDateSafe,
} from "@/shared/utils/date/formatDate";
import { useCalendarEventOverlay } from "../../hooks/useCalendarEventOverlay";
import DayEventsDrawer from "./components/DayEventsDrawer";
import {
  toDateOnlyString,
  toDateOnlyStringFromUTC,
} from "@/shared/utils/date/dateConverter";

const MyEventsCalendar = ({
  calendarEvents,
  awaitingDateEvents,
  awaitingDateMeta,
  draftsCount,
  isCalendarLoading,
  isCalendarFetching,
  isAwaitingDateLoading,
  onRangeChange,
}: MyEventsCalendarProps) => {
  const calendarRef = useRef<FullCalendar>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleMonthDate, setVisibleMonthDate] = useState<Date>(new Date());
  const [activeEventId, setActiveEventId] = useState<string | null>(null);
  const [dayDrawerDate, setDayDrawerDate] = useState<Date | null>(null);

  const {
    overlay,
    handleEventMouseEnter,
    handleEventMouseLeave,
    handleEventClick,
  } = useCalendarEventOverlay();

  const eventsWithStart = useMemo(
    () => calendarEvents.filter((e) => !!e.period?.startDate),
    [calendarEvents],
  );

  const eventsThisMonth = useMemo(
    () =>
      eventsWithStart.filter((e) => {
        const d = parseDateSafe(e.period.startDate!);
        return (
          d.getFullYear() === visibleMonthDate.getFullYear() &&
          d.getMonth() === visibleMonthDate.getMonth()
        );
      }).length,
    [eventsWithStart, visibleMonthDate],
  );

  const todayCount = useMemo(() => {
    const todayStr = new Date().toDateString();
    return eventsWithStart.filter(
      (e) => parseDateSafe(e.period.startDate!).toDateString() === todayStr,
    ).length;
  }, [eventsWithStart]);

  const pillEvents = useMemo(
    () =>
      [...eventsWithStart]
        .sort(
          (a, b) =>
            parseDateSafe(a.period.startDate!).getTime() -
            parseDateSafe(b.period.startDate!).getTime(),
        )
        .map((e) => ({ ...e, date: e.period.startDate! })),
    [eventsWithStart],
  );

  const fcEvents: EventInput[] = useMemo(
    () =>
      eventsWithStart.map((e) => {
        let end: string | undefined;
        if (e.period.endDate) {
          const endDate = parseDateSafe(e.period.endDate);
          endDate.setDate(endDate.getDate() + 1);
          end = toDateOnlyString(endDate);
        }

        return {
          id: e.id,
          title: e.name,
          start: e.period.startDate,
          end,
          extendedProps: { raw: e, isDraft: !e.isPublished },
        };
      }),
    [eventsWithStart],
  );

  const getEventsForDay = (day: Date) => {
    const dayStr = toDateOnlyString(day);
    return eventsWithStart.filter((e) => {
      const start = e.period.startDate!;
      const end = e.period.endDate ?? start;
      return dayStr >= start && dayStr <= end;
    });
  };

  const dayDrawerEvents = useMemo(
    () => (dayDrawerDate ? getEventsForDay(dayDrawerDate) : []),
    [dayDrawerDate, eventsWithStart],
  );

  const handleMoreLinkClick = (arg: { date: Date }) => {
    setDayDrawerDate(new Date(toDateOnlyStringFromUTC(arg.date) + "T00:00:00"));
    return "none" as const;
  };

  const handleDatesSet = (arg: DatesSetArg) => {
    const monthStart = arg.view.currentStart;
    setVisibleMonthDate(monthStart);
    calendarRef.current?.getApi().updateSize();

    const rangeStart = new Date(
      monthStart.getFullYear(),
      monthStart.getMonth() - 1,
      1,
    );
    const rangeEnd = new Date(
      monthStart.getFullYear(),
      monthStart.getMonth() + 2,
      0,
    );
    onRangeChange(
      formatDateCustom(rangeStart.toISOString(), "yyyy-MM-dd"),
      formatDateCustom(rangeEnd.toISOString(), "yyyy-MM-dd"),
    );
  };

  const handlePrev = () => calendarRef.current?.getApi().prev();
  const handleNext = () => calendarRef.current?.getApi().next();
  const handleToday = () => calendarRef.current?.getApi().today();

  const handleSelectPillEvent = (
    event: CalendarEventItem & { date: string },
  ) => {
    if(activeEventId === event.id) {
      setActiveEventId(null);
      return;
    }
    setActiveEventId(event.id);
    calendarRef.current?.getApi().gotoDate(event.date);
  };

  useEffect(() => {
    const ro = new ResizeObserver(() =>
      calendarRef.current?.getApi().updateSize(),
    );
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // O FullCalendar não expõe eventClassNames para o link "+X" — quando um
  // evento estoura dayMaxEventRows, ele só existe dentro do popover, sem
  // elemento próprio na célula. Para destacar o dia do evento pill ativo
  // mesmo quando ele está escondido atrás do "+X", localizamos a célula via
  // data-date e aplicamos a classe diretamente no more-link daquele dia.
  useEffect(() => {
    const api = calendarRef.current?.getApi();
    if (!api) return;

    const container = containerRef.current;
    if (!container) return;

    const moreLinks = container.querySelectorAll<HTMLElement>(
      ".fc-daygrid-more-link",
    );
    moreLinks.forEach((el) => el.classList.remove("active-more-link"));

    if (!activeEventId) return;

    const activeEvent = eventsWithStart.find((e) => e.id === activeEventId);
    if (!activeEvent) return;

    const start = activeEvent.period.startDate!;
    const end = activeEvent.period.endDate ?? start;

    container
      .querySelectorAll<HTMLElement>(".fc-daygrid-day")
      .forEach((dayEl) => {
        const dayDate = dayEl.getAttribute("data-date");
        if (!dayDate || dayDate < start || dayDate > end) return;

        const moreLink = dayEl.querySelector<HTMLElement>(
          ".fc-daygrid-more-link",
        );
        moreLink?.classList.add("active-more-link");
      });
  }, [activeEventId, eventsWithStart, fcEvents, visibleMonthDate]);

  const renderEventContent = (arg: EventContentArg) => (
    <CalendarEventPreview event={arg} />
  );

  const awaitingDateCount =
    awaitingDateMeta?.total ?? awaitingDateEvents.length;

  return (
    <div className={styles.container}>
      <EventPillsRow
        title="Próximos eventos"
        subtitle="Acesso rápido aos eventos com data definida"
        events={pillEvents}
        activeEventId={activeEventId}
        onSelectEvent={handleSelectPillEvent}
        isInitialLoading={isCalendarLoading}
        isFetching={isCalendarFetching}
      />

      <div className={styles.calendarContainer} ref={containerRef}>
        <div className={styles.calendarHeader}>
          <div className={styles.calendarHeaderTop}>
            <div className={styles.calendarHeaderTitleBlock}>
              <h2 className={styles.calendarTitle}>Calendário</h2>
              <p className={styles.calendarSubtitle}>
                Gerencie seus eventos e compromissos
              </p>
            </div>

            <div className={styles.calendarStats}>
              <div className={`${styles.statCard} ${styles.statCardWine}`}>
                <div className={styles.statIconBadge}>
                  <LuCalendarDays size={18} />
                </div>
                <div className={styles.statTextGroup}>
                  <span
                    key={`${visibleMonthDate.getFullYear()}-${visibleMonthDate.getMonth()}`}
                    className={styles.statValue}
                  >
                    {isCalendarLoading ? "–" : eventsThisMonth}
                  </span>
                  <span className={styles.statLabel}>Eventos neste mês</span>
                </div>
              </div>

              <div className={`${styles.statCard} ${styles.statCardCoral}`}>
                <div className={styles.statIconBadge}>
                  <LuPencil size={18} />
                </div>
                <div className={styles.statTextGroup}>
                  <span className={styles.statValue}>{draftsCount ?? "–"}</span>
                  <span className={styles.statLabel}>Rascunhos</span>
                </div>
              </div>

              <div className={`${styles.statCard} ${styles.statCardSalmon}`}>
                <div className={styles.statIconBadge}>
                  <LuClock size={18} />
                </div>
                <div className={styles.statTextGroup}>
                  <span className={styles.statValue}>
                    {isCalendarLoading ? "–" : todayCount}
                  </span>
                  <span className={styles.statLabel}>Eventos hoje</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.calendarHeaderNav}>
            <MuiMonthYearPicker
              value={visibleMonthDate}
              onSelect={(date) => calendarRef.current?.getApi().gotoDate(date)}
            />
            <div className={styles.navControls}>
              <div className={styles.navGroup}>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={handlePrev}
                  aria-label="Mês anterior"
                >
                  <LuChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={handleNext}
                  aria-label="Próximo mês"
                >
                  <LuChevronRight size={18} />
                </button>
              </div>
              <button
                type="button"
                className={styles.todayBtn}
                onClick={handleToday}
              >
                Hoje
              </button>
            </div>
          </div>
        </div>

        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={fcEvents}
          eventContent={renderEventContent}
          eventMouseEnter={(info) =>
            handleEventMouseEnter(
              info.el,
              info.event.extendedProps.raw as CalendarEventItem,
            )
          }
          eventMouseLeave={handleEventMouseLeave}
          eventClick={(info) =>
            handleEventClick(info.event.extendedProps.raw as CalendarEventItem)
          }
          eventTimeFormat={{
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            meridiem: false,
          }}
          eventClassNames={(arg) =>
            [
              styles.fcEvent,
              arg.event.extendedProps.isDraft ? styles.draftEvent : "",
              arg.event.id === activeEventId ? styles.activeEvent : "",
            ].filter(Boolean)
          }
          height="auto"
          headerToolbar={false}
          locale={ptBrLocale}
          dayMaxEventRows={4}
          moreLinkText={(num) => `+${num} ${num === 1 ? "evento" : "eventos"}`}
          moreLinkClick={handleMoreLinkClick}
          fixedWeekCount={false}
          datesSet={handleDatesSet}
        />
      </div>

      {(isAwaitingDateLoading || awaitingDateEvents.length > 0) && (
        <div className={styles.awaitingContainer}>
          <div className={styles.awaitingSectionHeader}>
            <LuClock size={18} className={styles.awaitingIcon} />
            <h2 className={styles.awaitingSectionTitle}>Aguardando data</h2>
            {!isAwaitingDateLoading && (
              <span className={styles.awaitingCount}>{awaitingDateCount}</span>
            )}
          </div>
          <MyEventsAwaitingDateGrid events={awaitingDateEvents} />
        </div>
      )}

      {overlay}

      <DayEventsDrawer
        date={dayDrawerDate}
        events={dayDrawerEvents}
        open={!!dayDrawerDate}
        onClose={() => setDayDrawerDate(null)}
      />
    </div>
  );
};

export default MyEventsCalendar;
