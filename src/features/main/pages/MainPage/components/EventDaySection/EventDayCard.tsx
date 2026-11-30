import styles from "./EventDaySection.module.scss";
import { EventDayCardProps } from "./types";
import { PREVIEW_SLOTS, toSlotProps } from "../../constants/previewSlots";
import PreviewSlot from "../PreviewSlot";

// Título no topo e a tela do app sangrando pelas bordas direita e inferior
const EventDayCard = ({ card }: EventDayCardProps) => (
  <li className={`${styles.card} ${styles[card.size]}`}>
    <h3 className={styles.cardTitle}>{card.title}</h3>
    <div className={styles.cardSlot}>
      <PreviewSlot {...toSlotProps(PREVIEW_SLOTS.eventDay[card.id])} />
    </div>
  </li>
);

export default EventDayCard;
