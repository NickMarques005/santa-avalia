import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuPencil } from "react-icons/lu";
import { AppEventItem } from "@/shared/types/features/event/event.item.types";
import CalendarEventCard from "../CalendarEventCard";
import CalendarEventDrawer from "../CalendarEventDrawer";
import { CalendarEventPreviewProps } from "./types";
import styles from "./CalendarEventPreview.module.scss";
import {
  DRAFT_COLOR,
  getEventColor,
} from "../../../../constants/eventColor.constants";
import useIsTouchDevice from "@/shared/hooks/ui/useIsTouchDevice";
import { BiSolidCalendarEvent } from "react-icons/bi";

const CARD_WIDTH = 280;
const CARD_HEIGHT = 320;

const CalendarEventPreview = ({ event }: CalendarEventPreviewProps) => {
  const isTouch = useIsTouchDevice();

  const [isVisible, setIsVisible] = useState(false); // popover desktop
  const [isDrawerOpen, setIsDrawerOpen] = useState(false); // sheet mobile
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const chipRef = useRef<HTMLDivElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const rawEvent = event.event.extendedProps.raw as AppEventItem;
  const isDraft = Boolean(event.event.extendedProps.isDraft);
  const isStart = event.isStart;
  const isEnd = event.isEnd;
  const isMiddle = !isStart && !isEnd;

  const color = isDraft ? DRAFT_COLOR : getEventColor(rawEvent.id);

  const cancelLeave = useCallback(() => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
  }, []);

  const scheduleHide = useCallback(() => {
    leaveTimer.current = setTimeout(() => setIsVisible(false), 150);
  }, []);

  useEffect(
    () => () => {
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
    },
    [],
  );

  const handleChipEnter = useCallback(() => {
    if (isTouch) return; // sem hover no touch, evita cálculo desnecessário
    cancelLeave();
    const chip = chipRef.current;
    if (!chip) return;
    const rect = chip.getBoundingClientRect();

    let left = rect.right + 10;
    if (left + CARD_WIDTH > window.innerWidth - 8)
      left = rect.left - CARD_WIDTH - 10;
    if (left < 8) left = 8;

    let top = rect.top;
    if (top + CARD_HEIGHT > window.innerHeight - 8)
      top = window.innerHeight - CARD_HEIGHT - 8;
    if (top < 8) top = 8;

    setPosition({ top, left });
    setIsVisible(true);
  }, [cancelLeave, isTouch]);

  const handleChipTap = useCallback(() => {
    if (!isTouch) return;
    setIsDrawerOpen(true);
  }, [isTouch]);

  // isEndClosed: fecha visualmente o bloco à direita — último segmento de um
  // evento multi-day (chipEnd) OU evento de dia único (isStart && isEnd)
  const isEndClosed = isEnd;

  const chipClass = [
    styles.chip,
    isStart && !isEnd ? styles.chipStart : "",
    !isStart && isEnd ? styles.chipEnd : "",
    isMiddle ? styles.chipMiddle : "",
    isEndClosed ? styles.chipClosed : "",
    isDraft ? styles.chipDraft : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div
        ref={chipRef}
        className={chipClass}
        style={
          {
            "--event-bg": color.bg,
            "--event-border": color.border,
            "--event-text": color.text,
          } as React.CSSProperties
        }
        onMouseEnter={handleChipEnter}
        onMouseLeave={scheduleHide}
        onClick={handleChipTap}
        role={isTouch ? "button" : undefined}
        tabIndex={isTouch ? 0 : undefined}
      >
        {isStart && (event.timeText || isDraft) && (
          <span className={styles.chipMeta}>
            <span className={styles.chipIcon} style={{ color: color.icon }}>
              <BiSolidCalendarEvent size={15} />
            </span>
            {event.timeText && (
              <span className={styles.chipTime}>{event.timeText}</span>
            )}
            {isDraft && (
              <>
                <span className={styles.chipDraftDot} title="Rascunho" />
                <span className={styles.chipDraftIcon} title="Rascunho">
                  <LuPencil size={11} />
                </span>
              </>
            )}
          </span>
        )}
        <span className={styles.chipTitle}>{rawEvent.name}</span>
      </div>

      {/* Desktop: popover fixo posicionado ao lado do chip, via hover */}
      {!isTouch &&
        createPortal(
          <AnimatePresence>
            {isVisible && (
              <motion.div
                style={{
                  top: position.top,
                  left: position.left,
                  position: "fixed",
                  zIndex: 9999,
                }}
                initial={{ opacity: 0, scale: 0.97, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 4 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                onMouseEnter={cancelLeave}
                onMouseLeave={scheduleHide}
              >
                <CalendarEventCard event={rawEvent} />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      {/* Mobile: bottom sheet aberto via tap no chip */}
      {isTouch && (
        <CalendarEventDrawer
          event={rawEvent}
          open={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
        />
      )}
    </>
  );
};

export default CalendarEventPreview;
