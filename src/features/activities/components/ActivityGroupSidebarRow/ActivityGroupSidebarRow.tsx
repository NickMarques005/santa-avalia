import clsx from "clsx";
import styles from "./ActivityGroupSidebarRow.module.scss";
import { ActivityGroupSidebarRowProps } from "./types";

/**
 * Linha de item com um "rail" lateral (dot + linha conectora) — mesmo layout
 * que o antigo GroupedList com leftSidebarRenderer, agora usado como
 * renderItem de uma linha individual dentro de uma lista virtualizada.
 */
const ActivityGroupSidebarRow = ({
  sidebar,
  sidebarWidth,
  isLastInGroup,
  children,
}: ActivityGroupSidebarRowProps) => (
  <div className={styles.sidebarRow}>
    <div
      className={clsx(styles.sidebarCol, isLastInGroup && styles.sidebarColLast)}
      style={{ width: sidebarWidth }}
    >
      {sidebar}
    </div>
    <div className={styles.sidebarContent}>{children}</div>
  </div>
);

export default ActivityGroupSidebarRow;
