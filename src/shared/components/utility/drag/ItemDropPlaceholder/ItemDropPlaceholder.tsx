import React from "react";
import clsx from "clsx";
import styles from "./ItemDropPlaceholder.module.scss";
import { ItemDropPlaceholderProps } from "./types";

// Placeholder fantasma no ponto de inserção durante um drag reordenável
// (listas com SortableContext) — sem consumidor ainda neste repo (as DnDs
// existentes hoje são mover-entre-containers, sem ordenação interna), mas
// faz parte do conjunto mínimo de primitivas de drag-and-drop compartilhadas.
const ItemDropPlaceholder: React.FC<ItemDropPlaceholderProps> = ({
  height,
  color,
  className,
}) => (
  <div
    className={clsx(styles.placeholder, className)}
    style={{
      height,
      ...(color ? { "--drop-placeholder-color": color } : {}),
    } as React.CSSProperties}
  />
);

export default ItemDropPlaceholder;
