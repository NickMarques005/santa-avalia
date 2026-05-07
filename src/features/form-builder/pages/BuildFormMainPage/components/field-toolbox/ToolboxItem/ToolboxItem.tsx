import clsx from "clsx";
import { useDraggable } from "@dnd-kit/core";
import styles from "./ToolboxItem.module.scss";
import { ToolboxItemProps } from "./types";
import { TbGripVertical, TbSquare } from "react-icons/tb";

export default function ToolboxItem({
  type,
  label,
  description,
  icon,
  className,
  collapsed = false,
}: ToolboxItemProps & {
  collapsed?: boolean;
}) {
  const id = `toolbox:${type}`;
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: {
      type,
      label,
      icon,
    },
  });

  const Icon = icon;

  const renderIcon = () => {
    if (Icon) {
      return <Icon size={18} color="currentColor" />;
    }
    return <TbSquare size={18} color="currentColor" />;
  };

  if (collapsed) {
    return (
      <div
        ref={setNodeRef}
        className={clsx(
          styles.toolboxItem,
          styles.collapsed,
          className,
          isDragging && styles.dragging,
        )}
        {...attributes}
        {...listeners}
        role="button"
        aria-pressed="false"
        aria-label={`Arrastar ${label}`}
        data-tool-type={type}
        title={`${label}${description ? ` - ${description}` : ""}`}
      >
        <div className={styles.iconWrap}>{renderIcon()}</div>
      </div>
    );
  }
  return (
    <div
      ref={setNodeRef}
      className={clsx(
        styles.toolboxItem,
        className,
        isDragging && styles.dragging,
      )}
      {...attributes}
      {...listeners}
      role="button"
      aria-pressed="false"
      aria-label={`Arrastar ${label}`}
      data-tool-type={type}
    >
      <div className={styles.left}>
        <div className={styles.iconWrap}>{renderIcon()}</div>
      </div>

      <div className={styles.middle}>
        <div className={styles.label}>{label}</div>
        {description && <div className={styles.description}>{description}</div>}
      </div>

      <div className={styles.right}>
        <TbGripVertical size={16} color="currentColor" />
      </div>
    </div>
  );
}
