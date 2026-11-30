import React, { useCallback } from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import { TbCheck, TbClipboardCheck, TbClock, TbHourglassHigh, TbPlayerPause, TbPlayerPlay } from "react-icons/tb";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { DEFAULT_EVENT_TIMEZONE } from "@/features/events/helpers/formatEventSchedule.helper";
import type { JourneyMoment } from "@/features/events/subfeatures/live/helpers/journeyMoment";
import { summarizeLiveWork } from "@/features/events/subfeatures/live/helpers/summarizeLiveWork";
import { getScheduledEndAt } from "@/features/events/helpers/getScheduledEndAt.helper";
import {
  buildEventDayProgress,
  findNextSession,
  isActiveOccurrence,
  type EventDayProgress,
} from "@/features/events/subfeatures/live/helpers/eventDays";
import {
  formatLiveClockTime,
  formatLiveDateTime,
  formatLiveTimeRange,
} from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import styles from "./LiveEventJourneyNote.module.scss";
import { formatCount } from "@/shared/utils/string/pluralize";

// Esta nota só existe para `in_progress`: com o evento encerrado/concluído o layout troca a experiência ao vivo
// inteira pela página de pós-evento (CurrentEventLiveLayout). A situação (sessão rodando / sem sessão / prazo
// estendido) vem de `resolveJourneyMoment`; só "sessão rodando" tem as fases início/meio/reta final.
type Phase = "start" | "middle" | "ending";
type NoteKey = Phase | Exclude<JourneyMoment, "running">;

const NOTE_COPY: Record<NoteKey, { eyebrow: string; title: string }> = {
  idle: { eyebrow: "Sem sessão agora", title: "Nenhuma sessão em andamento" },
  extended: { eyebrow: "Prazo estendido", title: "O evento está na prorrogação" },
  start: { eyebrow: "Início do evento", title: "O evento começou!" },
  middle: { eyebrow: "Em andamento", title: "O evento está a todo vapor" },
  ending: { eyebrow: "Reta final", title: "Estamos na reta final" },
};

// Hoje sem sessão: o card em destaque mostra o momento em vez de um "—" vazio.
const TODAY_ICON: Record<JourneyMoment, IconType> = {
  running: TbPlayerPlay,
  idle: TbPlayerPause,
  extended: TbHourglassHigh,
};

const NEXT_SESSION_PREFIX = { today: "hoje às", tomorrow: "amanhã às" } as const;

// Começo / meio / fim a partir do dia corrente e do tempo decorrido do período.
const resolvePhase = ({ total, current, daysLeft, elapsedRatio }: EventDayProgress): Phase => {
  if (elapsedRatio >= 0.8 || (total > 1 && daysLeft === 0)) return "ending";
  if (elapsedRatio < 0.2 || (total > 1 && current === 1)) return "start";
  return "middle";
};

interface LiveEventJourneyNoteProps {
  event: EventLiveData;
  moment: JourneyMoment;
  illustration?: string | null;
}

const LiveEventJourneyNote: React.FC<LiveEventJourneyNoteProps> = ({ event, moment, illustration }) => {
  const now = new Date();
  const timezone = event.lifecycle?.timezone ?? DEFAULT_EVENT_TIMEZONE;
  const scheduledEndAt = getScheduledEndAt(event);
  const isExtended = moment === "extended";

  const dayProgress = buildEventDayProgress(event.effectiveStartAt, scheduledEndAt, now, event.occurrences, timezone);
  const nextSession = findNextSession(event.occurrences, now, timezone);
  const noteKey: NoteKey = moment === "running" ? (dayProgress ? resolvePhase(dayProgress) : "middle") : moment;

  // Leva o slider até o card de hoje na montagem (sem rolar a página: só o container do slider).
  const centerOnToday = useCallback((el: HTMLLIElement | null) => {
    const container = el?.closest<HTMLElement>('[role="group"]');
    if (!el || !container) return;
    container.scrollLeft +=
      el.getBoundingClientRect().left - container.getBoundingClientRect().left - (container.clientWidth - el.clientWidth) / 2;
  }, []);

  const { totalScheduledEvaluations } = event.dashboard;
  const { resolvedCount } = summarizeLiveWork(event.dashboard);
  const evaluationsLabel =
    totalScheduledEvaluations > 0 ? `${resolvedCount} de ${totalScheduledEvaluations} avaliações finalizadas` : null;

  const nextSessionText = nextSession
    ? nextSession.isLive
      ? `Sessão em andamento até ${formatLiveClockTime(nextSession.endsAt)}`
      : nextSession.when === "later"
        ? `Próxima sessão em ${formatLiveDateTime(nextSession.startsAt)}`
        : `Próxima sessão ${NEXT_SESSION_PREFIX[nextSession.when]} ${formatLiveClockTime(nextSession.startsAt)}`
    : null;

  const copy = NOTE_COPY[noteKey];
  const TodayIcon = TODAY_ICON[moment];

  const subtitle = isExtended
    ? `Prorrogado até ${formatLiveDateTime(scheduledEndAt ?? event.effectiveEndAt ?? "")}`
    : dayProgress && dayProgress.total > 1
      ? `Dia ${dayProgress.current} de ${dayProgress.total} · ${
          dayProgress.daysLeft > 0 ? `faltam ${formatCount(dayProgress.daysLeft, "dia", "dias")}` : "último dia"
        }`
      : `Evento de um único dia${
          dayProgress?.days[0] ? ` · ${formatCount(dayProgress.days[0].sessionsCount, "sessão", "sessões")}` : ""
        }`;

  const percent = dayProgress ? Math.round(dayProgress.elapsedRatio * 100) : 0;

  // Um dia só: um slider com um único card de dia não diz nada — a unidade de progresso vira a sessão.
  const isSingleDay = dayProgress?.total === 1;
  const daySessions = isSingleDay
    ? event.occurrences
        .filter(isActiveOccurrence)
        .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
        .map((occurrence) => {
          const nowMs = now.getTime();
          const state =
            Date.parse(occurrence.endsAt) <= nowMs
              ? "done"
              : Date.parse(occurrence.startsAt) <= nowMs
                ? "today"
                : "upcoming";
          return { occurrence, state };
        })
    : [];

  return (
    <div className={clsx(styles.note, styles[`tone-${noteKey}`])}>
      {/* Primeiro no DOM: à esquerda no desktop e, no column-reverse do tablet/mobile, embaixo do conteúdo. */}
      {illustration && (
        <div className={styles.illustrationWrap}>
          <img src={illustration} alt="" aria-hidden="true" className={clsx(styles.illustration, styles[`illustration-${moment}`])} />
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            {copy.eyebrow}
          </span>
          <h3 className={styles.title}>{copy.title}</h3>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        {dayProgress && !isExtended && (
          <div
            className={styles.progress}
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Tempo decorrido do evento"
          >
            <span className={styles.progressTrack}>
              <span className={styles.progressFill} style={{ width: `${percent}%` }} />
            </span>
            <span className={styles.progressLabel}>{percent}% do período</span>
          </div>
        )}

        {isSingleDay && daySessions.length > 0 && (
          <HorizontalScrollSlider>
            <ol className={styles.days}>
              {daySessions.map(({ occurrence, state }) => (
                <li
                  key={occurrence.id}
                  ref={state === "today" ? centerOnToday : undefined}
                  className={clsx(styles.day, styles.session, styles[`day-${state}`])}
                  aria-current={state === "today" ? "time" : undefined}
                >
                  <span className={styles.dayWeekday}>
                    {state === "today" ? "Agora" : formatLiveClockTime(occurrence.startsAt)}
                  </span>
                  <span className={styles.sessionTitle} title={occurrence.meta?.title ?? undefined}>
                    {occurrence.meta?.title ?? "Sessão"}
                  </span>
                  <span className={styles.daySessions}>
                    {state === "done" ? (
                      <TbCheck size={14} strokeWidth={3} aria-label="Sessão concluída" />
                    ) : (
                      formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt)
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </HorizontalScrollSlider>
        )}

        {dayProgress && !isSingleDay && (
          <HorizontalScrollSlider>
            <ol className={styles.days}>
              {dayProgress.days.map((day) => (
                <li
                  key={day.key}
                  ref={day.state === "today" ? centerOnToday : undefined}
                  className={clsx(styles.day, styles[`day-${day.state}`])}
                  aria-current={day.state === "today" ? "date" : undefined}
                >
                  <span className={styles.dayWeekday}>{day.state === "today" ? "Hoje" : day.weekday}</span>
                  <span className={styles.dayNumber}>{day.dayOfMonth}</span>
                  <span className={styles.dayMonth}>{day.month}</span>
                  <span className={styles.daySessions}>
                    {day.state === "done" ? (
                      <TbCheck size={14} strokeWidth={3} aria-label="Dia concluído" />
                    ) : day.sessionsCount > 0 ? (
                      formatCount(day.sessionsCount, "sessão", "sessões")
                    ) : day.state === "today" ? (
                      <TodayIcon size={16} strokeWidth={2.5} aria-label={copy.eyebrow} />
                    ) : (
                      "—"
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </HorizontalScrollSlider>
        )}

        <ul className={styles.facts}>
          {nextSessionText && (
            <li className={styles.fact}>
              <TbClock size={16} aria-hidden="true" />
              {nextSessionText}
            </li>
          )}
          {evaluationsLabel && (
            <li className={styles.fact}>
              <TbClipboardCheck size={16} aria-hidden="true" />
              {evaluationsLabel}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default LiveEventJourneyNote;
