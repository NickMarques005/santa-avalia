import styles from "./DashboardGrid.module.scss";
import { DashboardGridProps } from "./types";

/*
 * Layout macro do dashboard.
 * Define colunas e linhas. Filhos diretos devem ser DashboardGridItem.
*/
const DashboardGrid: React.FC<DashboardGridProps> = ({
    children,
    className,
    style,
    columns = "1fr",
    rows,
    gap = "md",
    autoRows,
}) => (
    <div
        className={`${styles.grid} ${styles[`gap-${gap}`]} ${className ?? ""}`}
        style={{
            gridTemplateColumns: columns,
            gridTemplateRows: rows,
            gridAutoRows: autoRows,
            ...style,
        }}
    >
        {children}
    </div>
);

export default DashboardGrid;