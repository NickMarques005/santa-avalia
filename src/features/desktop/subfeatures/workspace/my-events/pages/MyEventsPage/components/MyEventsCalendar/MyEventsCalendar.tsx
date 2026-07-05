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
import { CalendarEventItem } from "@/shared/types/features/event/event.item.types";
import styles from "./MyEventsCalendar.module.scss";
import CalendarEventPreview from "./components/CalendarEventPreview";
import { MyEventsCalendarProps } from "./types";
import EventPillsRow from "../EventPillsRow";
import MyEventsAwaitingDateGrid from "../MyEventsAwaitingDateGrid";
import MuiMonthYearPicker from "@/shared/mui/components/picker/MuiMonthYearPicker";

// Formata Date local em "YYYY-MM-DD" sem passar por UTC (toISOString desloca o dia perto da virada)
function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const MyEventsCalendar = ({
  calendarEvents,
  awaitingDateEvents,
  awaitingDateMeta,
  draftsCount,
  isCalendarLoading,
  isAwaitingDateLoading,
  onRangeChange,
}: MyEventsCalendarProps) => {
  const calendarRef = useRef<FullCalendar>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleMonthDate, setVisibleMonthDate] = useState<Date>(new Date());
  const [activeEventId, setActiveEventId] = useState<string | null>(null);

  const currentTitle = useMemo(
    () =>
      visibleMonthDate.toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric",
      }),
    [visibleMonthDate],
  );

  // calendarEvents já vem só com itens com startDate, dentro do range pedido via onRangeChange
  const eventsThisMonth = useMemo(
    () =>
      calendarEvents.filter((e) => {
        const d = new Date(e.startDate);
        return (
          d.getFullYear() === visibleMonthDate.getFullYear() &&
          d.getMonth() === visibleMonthDate.getMonth()
        );
      }).length,
    [calendarEvents, visibleMonthDate],
  );

  const todayCount = useMemo(() => {
    const todayStr = new Date().toDateString();
    return calendarEvents.filter(
      (e) => new Date(e.startDate).toDateString() === todayStr,
    ).length;
  }, [calendarEvents]);

  const pillEvents = useMemo(
    () =>
      [...calendarEvents]
        .sort(
          (a, b) =>
            new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
        )
        .slice(0, 15),
    [calendarEvents],
  );

  const fcEvents: EventInput[] = useMemo(
    () =>
      calendarEvents.map((e) => ({
        id: e.id,
        title: e.name,
        start: e.startDate,
        end: e.endDate || undefined,
        extendedProps: { raw: e, isDraft: !e.isPublished },
      })),
    [calendarEvents],
  );

  const handleDatesSet = (arg: DatesSetArg) => {
    const monthStart = arg.view.currentStart;
    setVisibleMonthDate(monthStart);
    calendarRef.current?.getApi().updateSize();

    // Mesmo range -1/+2 meses usado no pillEvents, pra não faltar dado nas bordas da navegação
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
    onRangeChange(toISODate(rangeStart), toISODate(rangeEnd));
  };

  const handlePrev = () => calendarRef.current?.getApi().prev();
  const handleNext = () => calendarRef.current?.getApi().next();
  const handleToday = () => calendarRef.current?.getApi().today();

  const handleSelectPillEvent = (event: CalendarEventItem) => {
    setActiveEventId(event.id);
    calendarRef.current?.getApi().gotoDate(event.startDate);
  };

  useEffect(() => {
    const ro = new ResizeObserver(() =>
      calendarRef.current?.getApi().updateSize(),
    );
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const renderEventContent = (arg: EventContentArg) => (
    <CalendarEventPreview event={arg} />
  );

  const awaitingDateCount =
    awaitingDateMeta?.total ?? awaitingDateEvents.length;

  return (
    <div className={styles.container}>
      <EventPillsRow
        events={pillEvents}
        activeEventId={activeEventId}
        onSelectEvent={handleSelectPillEvent}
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
                  <span className={styles.statValue}>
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
          dayMaxEventRows={3}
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
    </div>
  );
};

export default MyEventsCalendar;
