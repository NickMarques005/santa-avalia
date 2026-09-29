import React from "react";
import clsx from "clsx";
import { LuCalendarPlus } from "react-icons/lu";
import styles from "./EventConfirmationVisual.module.scss";
import { EventConfirmationVisualProps } from "./types";

// Visual reutilizável para ConfirmationFloatingPanel (prop `visual`) em
// confirmações relacionadas a um evento — mostra a imagem do evento, ou um
// fallback com ícone quando não há imagem.
const EventConfirmationVisual: React.FC<EventConfirmationVisualProps> = ({
  imageUrl,
  eventName,
  size = 80,
  className,
}) => (
  <div className={clsx(styles.visual, className)} style={{ width: size, height: size }}>
    {imageUrl ? (
      <img src={imageUrl} alt={eventName ?? "Evento"} className={styles.image} />
    ) : (
      <div className={styles.fallback}>
        <LuCalendarPlus size={Math.round(size * 0.42)} />
      </div>
    )}
  </div>
);

export default EventConfirmationVisual;
