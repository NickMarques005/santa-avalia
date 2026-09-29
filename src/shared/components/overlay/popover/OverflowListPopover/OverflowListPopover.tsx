import clsx from "clsx";
import BasePopover from "../BasePopover";
import styles from "./OverflowListPopover.module.scss";
import { OverflowListPopoverProps } from "./types";

// Popover genérico pra listas compactas ("+X" -> lista completa) — mesmo
// BasePopover de InfoPopover, mas o conteúdo é uma lista de itens
// (renderItem por item) em vez de um texto/descrição único.
function OverflowListPopover<T>({
  isOpen,
  onClose,
  triggerRef,
  items,
  getKey,
  renderItem,
  title,
  placement = "bottom-start",
  maxWidth = 260,
  maxHeight = 440,
  className,
  onMouseEnter,
  onMouseLeave,
}: OverflowListPopoverProps<T>) {
  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement={placement}
      maxWidth={maxWidth}
      maxHeight={maxHeight}
      className={clsx(styles.popoverContainer, className)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {title && <span className={styles.title}>{title}</span>}
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={getKey(item)} className={styles.listItem}>
            {renderItem(item)}
          </li>
        ))}
      </ul>
    </BasePopover>
  );
}

export default OverflowListPopover;
