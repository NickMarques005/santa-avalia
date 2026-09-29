import React, { useCallback, useMemo, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { EventContentArg, EventHoveringArg, EventInput } from "@fullcalendar/core";
import { format, parseISO } from "date-fns";
import styles from "./LiveEventOccurrenceCalendar.module.scss";
import type { Occurrence } from "@/shared/types/features/period/period.types";
import { computeOccurrenceTemporalState } from "@/features/events/helpers/live/occurrenceTemporalState";
import { TbClock } from "react-icons/tb";

interface LiveEventOccurrenceCalendarProps {
  occurrences: Occurrence[];
  initialDate?: string | null;
}

const STATE_COLORS: Record<string, { solid: string; tint: string; tintText: string }> = {
  ended: { solid: "#9ca3af", tint: "rgba(156,163,175,0.15)", tintText: "#4b5563" },
  active: { solid: "#e22948", tint: "rgba(226,41,72,0.15)", tintText: "#b91c3a" },
  future: { solid: "#4f46e5", tint: "rgba(79,70,229,0.13)", tintText: "#3730a3" },
};

const TOOLTIP_OFFSET = 14;

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  title: string;
  timeRange: string;
  state: string;
  color: (typeof STATE_COLORS)[string];
}

// Calendário de Occurrences do evento em andamento (RDN §3.2) — mesma
// filosofia da EventPeriodCalendar (eventContent puro, tooltip via
// eventMouseEnter/Leave + div irmã, nunca hooks/portais dentro do
// eventContent — fullcalendar/fullcalendar#7819), mas sem a expansão de
// slots: Occurrence já é a data/hora concreta.
const LiveEventOccurrenceCalendar: React.FC<LiveEventOccurrenceCalendarProps> = ({ occurrences, initialDate }) => {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const now = useMemo(() => new Date(), []);

  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    title: "",
    timeRange: "",
    state: "",
    color: STATE_COLORS.future,
  });

  const events = useMemo<EventInput[]>(
    () =>
      occurrences.map((occ) => {
        const state = computeOccurrenceTemporalState(occ, now);
        const color = STATE_COLORS[state];
        return {
          id: occ.id,
          title: occ.meta?.title ?? "Sessão",
          start: occ.startsAt,
          end: occ.endsAt,
          backgroundColor: "transparent",
          borderColor: "transparent",
          extendedProps: {
            state,
            solidColor: color.solid,
            tintColor: color.tint,
            tintText: color.tintText,
            startsAt: occ.startsAt,
            endsAt: occ.endsAt,
            location: occ.meta?.location,
          },
        };
      }),
    [occurrences, now]
  );

  const calcTooltipPos = useCallback((mouseX: number, mouseY: number) => {
    const tw = tooltipRef.current?.offsetWidth ?? 220;
    const th = tooltipRef.current?.offsetHeight ?? 100;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let x = mouseX + TOOLTIP_OFFSET;
    let y = mouseY + TOOLTIP_OFFSET;
    if (x + tw > vw - 8) x = mouseX - tw - TOOLTIP_OFFSET;
    if (y + th > vh - 8) y = mouseY - th - TOOLTIP_OFFSET;
    return { x, y };
  }, []);

  const handleEventMouseEnter = useCallback(
    (arg: EventHoveringArg) => {
      const ep = arg.event.extendedProps;
      const rect = (arg.el as HTMLElement).getBoundingClientRect();
      const pos = calcTooltipPos(rect.left + rect.width / 2, rect.top);
      const timeRange = `${format(parseISO(ep.startsAt as string), "HH:mm")} – ${format(parseISO(ep.endsAt as string), "HH:mm")}`;
      const stateLabel = ep.state === "active" ? "Ao vivo agora" : ep.state === "ended" ? "Encerrada" : "Agendada";

      setTooltip({
        visible: true,
        x: pos.x,
        y: pos.y,
        title: arg.event.title,
        timeRange,
        state: stateLabel,
        color: { solid: ep.solidColor as string, tint: ep.tintColor as string, tintText: ep.tintText as string },
      });
    },
    [calcTooltipPos]
  );

  const handleEventMouseLeave = useCallback(() => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  const renderEventContent = useCallback((arg: EventContentArg) => {
    const ep = arg.event.extendedProps;
    const tint = ep.tintColor as string;
    const solid = ep.solidColor as string;
    const tintText = ep.tintText as string;
    return (
      <div className={styles.eventPill} style={{ backgroundColor: tint }}>
        <span className={styles.eventDot} style={{ backgroundColor: solid }} />
        <span className={styles.eventLabel} style={{ color: tintText }}>
          {arg.event.title}
        </span>
      </div>
    );
  }, []);

  return (
    <>
      <div className={styles.calendarWrapper}>
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          initialDate={initialDate ?? undefined}
          events={events}
          locale="pt-br"
          headerToolbar={{ left: "prev,next today", center: "title", right: "" }}
          height="auto"
          dayMaxEvents={3}
          eventContent={renderEventContent}
          eventMouseEnter={handleEventMouseEnter}
          eventMouseLeave={handleEventMouseLeave}
        />
      </div>

      {tooltip.visible && (
        <div ref={tooltipRef} className={styles.tooltip} style={{ left: tooltip.x, top: tooltip.y }}>
          <div className={styles.tooltipCard}>
            <div className={styles.tooltipAccent} style={{ background: tooltip.color.solid }} />
            <div className={styles.tooltipBody}>
              <div className={styles.tooltipTitle}>{tooltip.title}</div>
              <div className={styles.tooltipRow}>
                <TbClock size={13} className={styles.tooltipRowIcon} />
                <span className={styles.tooltipRowText}>{tooltip.timeRange}</span>
              </div>
              <div
                className={styles.tooltipBadge}
                style={{ background: tooltip.color.tint, color: tooltip.color.tintText }}
              >
                {tooltip.state}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LiveEventOccurrenceCalendar;
