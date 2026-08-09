import clsx from "clsx";
import { useDroppable } from "@dnd-kit/core";
import styles from "./DefaultDropZone.module.scss";
import { DefaultDropZoneProps } from "./types";

export default function DefaultDropZone({
  id,
  children,
  className,
  onDropHint,
}: DefaultDropZoneProps) {
  const { isOver, setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={clsx(styles.dropZone, className, isOver && styles.over)}
      data-dropzone-id={id}
      aria-label="Área de drop"
    >
      <div className={styles.inner}>
        {children ? (
          children
        ) : (
          <div className={styles.emptyHint}>
            {onDropHint ?? "Arraste campos aqui"}
          </div>
        )}
      </div>

      <div className={styles.badge}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 5v14M5 12h14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
