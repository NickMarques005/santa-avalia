import { useMemo, useRef } from "react";
import { useInView } from "framer-motion";
import styles from "./EventMarquee.module.scss";
import EventMarqueeRow from "./EventMarqueeRow";
import { EventMarqueeProps, MarqueeDirection } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useShowcaseEvents } from "../../hooks/useShowcaseEvents";
import { buildShowcaseRows } from "../../helpers/buildShowcaseRows";

const DIRECTIONS: MarqueeDirection[] = ["left", "right", "left"];

// L4: fileiras de eventos atrás do mascote. Busca a ~1 viewport de distância
// e só aparece quando há eventos públicos reais para mostrar
const EventMarquee = ({ onStart }: EventMarqueeProps) => {
  const regionRef = useRef<HTMLDivElement>(null);
  const isNear = useInView(regionRef, { once: true, margin: "100% 0px 100% 0px" });
  const { isMobile } = useResponsive();
  const events = useShowcaseEvents(isNear);

  const rows = useMemo(
    () => (events?.length ? buildShowcaseRows(events, isMobile ? 2 : 3) : []),
    [events, isMobile],
  );

  return (
    <div
      ref={regionRef}
      className={styles.marquee}
      role="region"
      aria-label="Eventos realizados no Santa Avalia"
      data-ready={rows.length > 0}
    >
      {rows.map((slots, index) => (
        <EventMarqueeRow
          key={index}
          index={index}
          slots={slots}
          direction={DIRECTIONS[index]}
          onStart={onStart}
        />
      ))}
    </div>
  );
};

export default EventMarquee;
