import React, { useCallback, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { format, parseISO, startOfMonth } from "date-fns";
import type { EventPeriod, Occurrence } from "@/shared/types/features/period/period.types";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import DefaultBottomSheet from "@/shared/components/overlay/bottom-sheet/DefaultBottomSheet";
import useNow from "@/shared/hooks/time/now/useNow";
import useBreakpointDown from "@/shared/hooks/ui/useBreakpointDown";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { DEFAULT_EVENT_TIMEZONE } from "@/features/events/helpers/formatEventSchedule.helper";
import type { CalendarCardTarget, CalendarPreviewMode, CalendarSession } from "./types";
import { resolveSessionStatus } from "./helpers/resolveSessionStatus";
import { formatMonthTitle, getWeekdayLabels } from "./helpers/calendarFormat";
import {
  buildMonthGrid,
  getExtensionRange,
  getGridRange,
  getPeriodSegment,
  sessionDayKey,
  shiftMonth,
} from "./helpers/calendarGrid";
import { useCalendarSessions } from "./hooks/useCalendarSessions";
import { useHoverCardController } from "./hooks/useHoverCardController";
import { useMaxWidth } from "./hooks/useMaxWidth";
import CalendarToolbar from "./components/CalendarToolbar/CalendarToolbar";
import CalendarWeekRow from "./components/CalendarWeekRow/CalendarWeekRow";
import CalendarAgendaList from "./components/CalendarAgendaList/CalendarAgendaList";
import SessionHoverCard from "./components/SessionHoverCard/SessionHoverCard";
import DaySessionList from "./components/SessionHoverCard/components/DaySessionList/DaySessionList";
import styles from "./LiveEventOccurrenceCalendar.module.scss";

const NOW_TICK_MS = 30_000;
// ate essa largura a grade mensal fica apertada demais: troca pela lista de agenda
const AGENDA_MAX_WIDTH = 700;
const WEEKDAY_LABELS = getWeekdayLabels();
const EMPTY_SESSIONS: CalendarSession[] = [];

interface LiveEventOccurrenceCalendarProps {
  eventId: string;
  eventName: string;
  occurrences: Occurrence[];
  period?: EventPeriod | null;
  // Fim prorrogado (so quando posterior ao do periodo)
  extendedEndAt?: string | null;
  initialDate?: string | null;
  canManageResources?: boolean;
}

const isActiveOccurrence = (occurrence: Occurrence) =>
  occurrence.status !== "cancelled" && occurrence.status !== "superseded";

// Calendario mensal das sessoes (Occurrence) do evento em andamento. Grid proprio (6x7) em vez de FullCalendar:
// linhas de altura variavel, barra de periodo continua entre semanas, cards e popover proprios exigiriam overrides
// pesados. Um unico timer de 30s no componente raiz alimenta status e contagens.
const LiveEventOccurrenceCalendar: React.FC<LiveEventOccurrenceCalendarProps> = ({
  eventId,
  eventName,
  occurrences,
  period,
  extendedEndAt,
  initialDate,
  canManageResources = false,
}) => {
  const timezone = period?.timezone ?? DEFAULT_EVENT_TIMEZONE;
  const now = useNow(NOW_TICK_MS);
  const todayKey = sessionDayKey(new Date(now).toISOString(), timezone);

  const periodStartKey = period?.startDate?.slice(0, 10);
  const periodEndKey = period?.endDate?.slice(0, 10) ?? periodStartKey;

  const extension = useMemo(
    () => getExtensionRange(periodEndKey, extendedEndAt ? sessionDayKey(extendedEndAt, timezone) : null),
    [periodEndKey, extendedEndAt, timezone],
  );

  const [month, setMonth] = useState(() => {
    const todayInPeriod = !!periodStartKey && !!periodEndKey && todayKey >= periodStartKey && todayKey <= (extension?.endKey ?? periodEndKey);
    if (todayInPeriod) return startOfMonth(parseISO(todayKey));
    return startOfMonth(initialDate ? parseISO(initialDate) : parseISO(todayKey));
  });

  const isSheetMode = useBreakpointDown("tabletSmall");
  const isAgendaMode = useMaxWidth(AGENDA_MAX_WIDTH);

  const weeks = useMemo(() => buildMonthGrid(month), [month]);
  const range = useMemo(() => getGridRange(weeks), [weeks]);

  const { sessions, isLoading } = useCalendarSessions(eventId, range, occurrences, timezone, now);

  const sessionsByDay = useMemo(() => {
    const map = new Map<string, CalendarSession[]>();
    for (const session of sessions) {
      const key = sessionDayKey(session.startsAt, timezone);
      const list = map.get(key);
      if (list) list.push(session);
      else map.set(key, [session]);
    }
    return map;
  }, [sessions, timezone]);

  const summary = useMemo(() => {
    const active = occurrences.filter(isActiveOccurrence);
    return {
      total: active.length,
      remaining: active.filter((occurrence) => resolveSessionStatus(occurrence, now) !== "finished").length,
    };
  }, [occurrences, now]);

  const agendaDays = useMemo(
    () =>
      weeks
        .flat()
        .filter((day) => day.inMonth && sessionsByDay.has(day.key))
        .map((day) => ({ key: day.key, sessions: sessionsByDay.get(day.key) ?? EMPTY_SESSIONS })),
    [weeks, sessionsByDay],
  );

  // Mês vazio na agenda: aponta o mês com sessão mais próximo (o seguinte antes do anterior).
  const monthKey = format(month, "yyyy-MM");
  const jumpMonthKey = useMemo(() => {
    if (!isAgendaMode || agendaDays.length > 0) return null;
    const keys = occurrences.filter(isActiveOccurrence).map((o) => sessionDayKey(o.startsAt, timezone).slice(0, 7));
    const next = keys.filter((key) => key > monthKey).sort()[0];
    return next ?? keys.filter((key) => key < monthKey).sort().at(-1) ?? null;
  }, [isAgendaMode, agendaDays.length, occurrences, timezone, monthKey]);

  const { active, openNow, scheduleOpen, scheduleClose, cancelClose, close } = useHoverCardController();

  const navigate = useNavigate();
  const { navigateToEventLiveProjectDetail, navigateToEventEditSub } = useEventNavigation();

  // Callbacks estaveis (os cards sao memoizados) que leem a navegacao mais recente
  const navRef = useRef({ navigateToEventLiveProjectDetail, navigateToEventEditSub, navigate });
  navRef.current = { navigateToEventLiveProjectDetail, navigateToEventEditSub, navigate };

  const openSession = useCallback(
    (sessionId: string) => {
      close();
      navRef.current.navigate(
        `${buildCurrentEventLivePath("SESSIONS", eventId)}?sessionId=${encodeURIComponent(sessionId)}`,
      );
    },
    [close, eventId],
  );
  // Abre a aba Projetos já filtrada pela sessão (mesmo `?sessionId=` da aba Sessões).
  const openProjects = useCallback(
    (sessionId: string) => {
      close();
      navRef.current.navigate(
        `${buildCurrentEventLivePath("PROJECTS", eventId)}?sessionId=${encodeURIComponent(sessionId)}`,
      );
    },
    [close, eventId],
  );
  const openProject = useCallback(
    (projectId: string) => {
      close();
      navRef.current.navigateToEventLiveProjectDetail(eventId, projectId);
    },
    [close, eventId],
  );
  const assignProjects = useCallback(() => {
    close();
    navRef.current.navigateToEventEditSub(eventId, "SESSIONS");
  }, [close, eventId]);

  const handlePreview = useCallback(
    (target: CalendarCardTarget, anchor: HTMLElement, mode: CalendarPreviewMode) => {
      if (mode === "hover") scheduleOpen(target, anchor);
      else openNow(target, anchor, mode === "activate");
    },
    [openNow, scheduleOpen],
  );

  const changeMonth = (delta: number) => {
    close();
    setMonth((current) => shiftMonth(current, delta));
  };
  const goToToday = () => {
    close();
    setMonth(startOfMonth(parseISO(todayKey)));
  };

  // Mantem o ultimo conteudo montado durante a animacao de saida do popover
  const lastActiveRef = useRef(active);
  if (active) lastActiveRef.current = active;
  const display = active ?? lastActiveRef.current;
  const anchorRef = useRef<HTMLElement | null>(null);
  anchorRef.current = display?.anchor ?? null;

  const displayedSession =
    display?.target.kind === "session" ? sessions.find((session) => session.id === display.target.id) : undefined;
  const displayedDay = display?.target.kind === "day" ? (sessionsByDay.get(display.target.id) ?? EMPTY_SESSIONS) : null;

  const renderCardContent = (embedded: boolean) => {
    if (displayedSession) {
      return (
        <SessionHoverCard
          session={displayedSession}
          now={now}
          timezone={timezone}
          isLoadingDetails={isLoading}
          canManageResources={canManageResources}
          autoFocus={display?.focusInto}
          embedded={embedded}
          onViewSession={openSession}
          onViewProjects={openProjects}
          onOpenProject={openProject}
          onAssignProjects={assignProjects}
          onFocusEnter={cancelClose}
          onFocusLeave={scheduleClose}
        />
      );
    }
    if (displayedDay) {
      return (
        <DaySessionList
          sessions={displayedDay}
          timezone={timezone}
          onOpen={openSession}
          onFocusEnter={cancelClose}
          onFocusLeave={scheduleClose}
          autoFocus={display?.focusInto}
        />
      );
    }
    return null;
  };

  const activeId = active ? active.target.id : null;

  return (
    <div className={styles.calendar}>
      <CalendarToolbar
        title={formatMonthTitle(month)}
        total={summary.total}
        remaining={summary.remaining}
        onPrev={() => changeMonth(-1)}
        onNext={() => changeMonth(1)}
        hasExtension={!!extension && !isAgendaMode}
        onToday={isAgendaMode ? undefined : goToToday}
      />

      {isAgendaMode ? (
        <CalendarAgendaList
          days={agendaDays}
          monthLabel={formatMonthTitle(month).toLowerCase()}
          jumpTarget={
            jumpMonthKey
              ? {
                  direction: jumpMonthKey > monthKey ? "next" : "prev",
                  monthLabel: formatMonthTitle(parseISO(`${jumpMonthKey}-01`)).toLowerCase(),
                  onJump: () => {
                    close();
                    setMonth(startOfMonth(parseISO(`${jumpMonthKey}-01`)));
                  },
                }
              : null
          }
          timezone={timezone}
          activeId={activeId}
          onPreview={handlePreview}
          onPreviewEnd={scheduleClose}
          onOpen={openSession}
        />
      ) : (
        <div className={styles.grid} role="grid" aria-label={formatMonthTitle(month)}>
          <div className={styles.weekdays} role="row">
            {WEEKDAY_LABELS.map((label) => (
              <span key={label} className={styles.weekday} role="columnheader">
                {label}
              </span>
            ))}
          </div>
          {weeks.map((week) => (
            <CalendarWeekRow
              key={week[0].key}
              week={week}
              segment={getPeriodSegment(week, periodStartKey, periodEndKey)}
              extension={extension ? getPeriodSegment(week, extension.startKey, extension.endKey) : null}
              eventName={eventName}
              todayKey={todayKey}
              sessionsByDay={sessionsByDay}
              timezone={timezone}
              activeId={activeId}
              previewOnTap={isSheetMode}
              onPreview={handlePreview}
              onPreviewEnd={scheduleClose}
              onOpen={openSession}
            />
          ))}
        </div>
      )}

      {isSheetMode ? (
        <DefaultBottomSheet open={!!active} onClose={close} ariaLabel="Detalhes da sessão">
          {renderCardContent(true)}
        </DefaultBottomSheet>
      ) : (
        <BasePopover
          isOpen={!!active}
          onClose={close}
          triggerRef={anchorRef}
          placement="bottom"
          overflowEnabled={false}
          style={{ width: displayedDay ? 300 : 320 }}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          {renderCardContent(false)}
        </BasePopover>
      )}
    </div>
  );
};

export default LiveEventOccurrenceCalendar;
