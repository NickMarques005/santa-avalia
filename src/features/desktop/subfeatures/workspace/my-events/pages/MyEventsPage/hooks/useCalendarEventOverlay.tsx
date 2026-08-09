import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarEventItem } from "@/features/events/types/event.item.types";
import useIsTouchDevice from "@/shared/hooks/ui/useIsTouchDevice";
import CalendarEventDrawer from "../components/MyEventsCalendar/components/CalendarEventDrawer";
import CalendarEventCard from "../components/MyEventsCalendar/components/CalendarEventCard";

const CARD_WIDTH = 280;
const CARD_HEIGHT = 320;

// Substitui o portal+hooks que antes viviam em CalendarEventPreview (uma
// instância por segmento de evento multi-dia). Aqui é uma única instância
// para todo o calendário, alimentada por eventMouseEnter/Leave/Click do
// FullCalendar — callbacks React normais, não sujeitos ao problema de timing
// do content-injection (fullcalendar/fullcalendar#7819).
export function useCalendarEventOverlay() {
  const isTouch = useIsTouchDevice();
  const [hoveredEvent, setHoveredEvent] = useState<CalendarEventItem | null>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [drawerEvent, setDrawerEvent] = useState<CalendarEventItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelLeave = useCallback(() => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
  }, []);

  const scheduleHide = useCallback(() => {
    leaveTimer.current = setTimeout(() => setHoveredEvent(null), 150);
  }, []);

  const handleEventMouseEnter = useCallback(
    (el: HTMLElement, raw: CalendarEventItem) => {
      if (isTouch) return;
      cancelLeave();
      const rect = el.getBoundingClientRect();

      let left = rect.right + 10;
      if (left + CARD_WIDTH > window.innerWidth - 8)
        left = rect.left - CARD_WIDTH - 10;
      if (left < 8) left = 8;

      let top = rect.top;
      if (top + CARD_HEIGHT > window.innerHeight - 8)
        top = window.innerHeight - CARD_HEIGHT - 8;
      if (top < 8) top = 8;

      setPosition({ top, left });
      setHoveredEvent(raw);
    },
    [isTouch, cancelLeave],
  );

  const handleEventMouseLeave = useCallback(() => {
    if (isTouch) return;
    scheduleHide();
  }, [isTouch, scheduleHide]);

  const handleEventClick = useCallback(
    (raw: CalendarEventItem) => {
      if (!isTouch) return;
      setDrawerEvent(raw);
      setIsDrawerOpen(true);
    },
    [isTouch],
  );

  const overlay =
    typeof document === "undefined"
      ? null
      : createPortal(
          <>
            {!isTouch && (
              <AnimatePresence>
                {hoveredEvent && (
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
                    <CalendarEventCard event={hoveredEvent} />
                  </motion.div>
                )}
              </AnimatePresence>
            )}

            {isTouch && drawerEvent && (
              <CalendarEventDrawer
                event={drawerEvent}
                open={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
              />
            )}
          </>,
          document.body,
        );

  return {
    overlay,
    isTouch,
    handleEventMouseEnter,
    handleEventMouseLeave,
    handleEventClick,
  };
}