import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Collapse, Fade } from "@mui/material";
import { RiCalendarEventFill } from "react-icons/ri";
import { LuChevronRight, LuClock, LuRadio } from "react-icons/lu";
import { useLiveEvents } from "@/app/contexts/global/app/event/LiveEventsContext";
import Button from "@/shared/components/controls/toggle/button/Button";
import useNow from "@/shared/hooks/time/now/useNow";
import images from "@/shared/utils/ui/images/images";
import { getEventLivePath } from "@/shared/constants/paths/app/event/eventPaths";
import type { LiveEventCompactItem } from "@/features/events/types/live-event.types";
import { LiveEventsBannerProps } from "./types";
import styles from "./LiveEventsBanner.module.scss";
import { FaFire } from "react-icons/fa";

const MAX_CHIPS = 3;
const ANIMATION_MS = 200;
// Fallback do avatar (sem imagem): ícone de evento sobre gradiente
const AVATAR_GRADIENTS = [
  "linear-gradient(135deg, #c62839, #f06c7d)",
  "linear-gradient(135deg, #8e2a5e, #d65a9a)",
  "linear-gradient(135deg, #5b3a9a, #a98be8)",
];

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

// "1d" · "2h 10min" · "5h" · "20min"
const formatRemaining = (ms: number): string => {
  if (ms <= 0) return "encerrando";
  if (ms >= DAY) return `${Math.floor(ms / DAY)}d`;
  const hours = Math.floor(ms / HOUR);
  const minutes = Math.floor((ms % HOUR) / MIN);
  if (hours === 0) return `${Math.max(minutes, 1)}min`;
  return minutes ? `${hours}h ${minutes}min` : `${hours}h`;
};

const endMs = (event: LiveEventCompactItem) =>
  event.endsAt ? Date.parse(event.endsAt) : Number.POSITIVE_INFINITY;

const LiveEventsBanner: React.FC<LiveEventsBannerProps> = ({ onViewAll }) => {
  const { liveEvents } = useLiveEvents();
  const now = useNow();
  // Guarda o último conteúdo para a animação de saída ainda ter o que mostrar.
  const lastEvents = useRef<LiveEventCompactItem[]>([]);
  if (liveEvents.length > 0) lastEvents.current = liveEvents;

  const isLive = liveEvents.length > 0;
  const events = isLive ? liveEvents : lastEvents.current;
  if (events.length === 0) return null;

  const sorted = [...events].sort((a, b) => endMs(a) - endMs(b));
  const visible = sorted.slice(0, MAX_CHIPS);
  const hidden = sorted.length - visible.length;
  const total = events.length;

  return (
    <Collapse in={isLive} timeout={ANIMATION_MS} unmountOnExit>
      <Fade in={isLive} timeout={ANIMATION_MS}>
        <div className={styles.spacing}>
          <section className={styles.banner} aria-label="Eventos em andamento">
            <div className={styles.illustrationWrapper}>
              <img
                className={styles.illustration}
                src={
                  images.event_images.illustrations
                    .current_live_event_banner_illustration
                }
                alt=""
              />
            </div>

            <div className={styles.body}>
              <div className={styles.content}>
                <div className={styles.header}>
                  <h2 className={styles.title}>Eventos em andamento</h2>
                  <span className={styles.count}>
                    <FaFire size={14} aria-hidden="true" />
                    {total} {total === 1 ? "ativo" : "ativos"}
                  </span>
                </div>

                <ul className={styles.chips}>
                  {visible.map((event, index) => {
                    const hasEnd = Number.isFinite(endMs(event));
                    const isSoonest = index === 0 && hasEnd;
                    return (
                      <li key={event.id} className={styles.chipItem}>
                        <Link
                          to={getEventLivePath(event.id)}
                          className={styles.chip}
                        >
                          {event.image ? (
                            <img
                              className={styles.avatar}
                              src={event.image}
                              alt=""
                            />
                          ) : (
                            <span
                              className={styles.avatar}
                              style={{
                                background:
                                  AVATAR_GRADIENTS[
                                    index % AVATAR_GRADIENTS.length
                                  ],
                              }}
                              aria-hidden="true"
                            >
                              <RiCalendarEventFill size={18} />
                            </span>
                          )}
                          <span className={styles.chipText}>
                            <span className={styles.chipName}>
                              {event.name}
                            </span>
                            <span
                              className={
                                isSoonest ? styles.timeSoon : styles.time
                              }
                            >
                              {isSoonest ? (
                                <LuClock size={12} aria-hidden="true" />
                              ) : (
                                <LuRadio size={12} aria-hidden="true" />
                              )}
                              {hasEnd
                                ? `Termina em ${formatRemaining(endMs(event) - now)}`
                                : "Em andamento"}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                  {hidden > 0 && <li className={styles.more}>+{hidden}</li>}
                </ul>
              </div>

              <Button
                variant="outline"
                scheme="primary"
                rightIcon={LuChevronRight}
                className={styles.viewAll}
                onClick={onViewAll}
              >
                Ver todos
              </Button>
            </div>
          </section>
        </div>
      </Fade>
    </Collapse>
  );
};

export default LiveEventsBanner;
