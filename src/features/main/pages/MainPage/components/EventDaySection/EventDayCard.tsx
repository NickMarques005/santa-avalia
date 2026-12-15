import { useRef } from "react";
import { useInView } from "framer-motion";
import styles from "./EventDaySection.module.scss";
import { EventDayCardProps } from "./types";
import { EVENT_DAY_SCENES } from "./constants/eventDayScenes";
import { PREVIEW_SLOTS, toSlotProps } from "../../constants/previewSlots";
import PreviewSlot from "../PreviewSlot";
import EventDayIllustration from "./components/EventDayIllustration";

// Título no topo e a tela do app sangrando pelas bordas direita e inferior
const EventDayCard = ({ card }: EventDayCardProps) => {
  const ref = useRef<HTMLLIElement>(null);
  // Cada card (inclusive a cópia do marquee) só anima enquanto está na tela
  const isVisible = useInView(ref);
  const Scene = EVENT_DAY_SCENES[card.id];

  return (
    <li ref={ref} className={styles.card}>
      <h3 className={styles.cardTitle}>{card.title}</h3>
      <div className={styles.cardSlot}>
        {Scene ? (
          <EventDayIllustration scene={Scene} playing={isVisible} />
        ) : (
          <PreviewSlot {...toSlotProps(PREVIEW_SLOTS.eventDay[card.id])} />
        )}
      </div>
    </li>
  );
};

export default EventDayCard;
