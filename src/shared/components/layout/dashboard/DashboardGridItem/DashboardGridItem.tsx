import styles from "./DashbordGridItem.module.scss";
import { DashboardGridItemProps } from "./types";

/**
 * Filho direto do DashboardGrid.
 * Aceita colSpan e rowSpan para ocupar múltiplas trilhas.
 */
const DashboardGridItem: React.FC<DashboardGridItemProps> = ({
    children,
    className,
    style,
    colSpan,
    rowSpan,
    colStart,
    rowStart,
}) => (
    <div
        className={`${styles.gridItem} ${className ?? ""}`}
        style={{
            gridColumn: colStart
                ? `${colStart} / span ${colSpan ?? 1}`
                : colSpan ? `span ${colSpan}` : undefined,
            gridRow: rowStart
                ? `${rowStart} / span ${rowSpan ?? 1}`
                : rowSpan ? `span ${rowSpan}` : undefined,
            minWidth: 0,
            minHeight: 0,
            ...style,
        }}
    >
        {children}
    </div>
);

export default DashboardGridItem;