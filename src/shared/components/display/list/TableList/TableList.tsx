import clsx from "clsx";
import styles from "./TableList.module.scss";
import { TableListProps } from "./types";
import TablePagination from "@/shared/components/navigation/pagination/TablePagination";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import { LuRefreshCw } from "react-icons/lu";

const HIDE_CLASS: Record<string, string> = {
  tablet: styles.hideTablet,
  tabletSmall: styles.hideTabletSmall,
  mobileLarge: styles.hideMobileLarge,
  mobile: styles.hideMobile,
};

const toPx = (v: string | number | undefined): string | undefined =>
  v === undefined ? undefined : typeof v === "number" ? `${v}px` : v;

const getColStyle = (col: {
  width?: string | number;
  minWidth?: string | number;
  maxWidth?: string | number;
  flex?: number;
}): React.CSSProperties => {
  if (col.flex !== undefined) {
    return {
      minWidth: toPx(col.minWidth),
    };
  }
  return {
    width: toPx(col.width),
    minWidth: toPx(col.minWidth),
  };
};

const getCellStyle = (
  col: {
    width?: string | number;
    minWidth?: string | number;
    maxWidth?: string | number;
    flex?: number;
    align?: "left" | "center" | "right";
  },
  extraStyle?: React.CSSProperties,
): React.CSSProperties => ({
  textAlign: col.align ?? "left",
  maxWidth: toPx(col.maxWidth),
  ...extraStyle,
});

const TableList = <T extends object>({
  items,
  renderRow,
  columns,
  title,
  onRefresh,
  isRefreshing = false,
  isLoading = false,
  isEmpty,
  emptyComponent,
  loadingComponent,
  skeletonRowCount = 5,
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onRowClick,
  containerClassName,
  tableClassName,
  rowClassName,
  rowStyle,
  style,
}: TableListProps<T>) => {
  const hasPagination = !!(
    onPageChange &&
    totalItems &&
    pageSize &&
    totalPages
  );
  const showHeader = !!(title || onRefresh || hasPagination);
  const isListEmpty = isEmpty ?? (!isLoading && items.length === 0);
  const hasFlex = columns.some((c) => c.flex !== undefined);

  return (
    <div className={clsx(styles.container, containerClassName)} style={style}>
      {showHeader && (
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            {title && <span className={styles.title}>{title}</span>}
          </div>
          <div className={styles.headerRight}>
            {hasPagination && (
              <TablePagination
                currentPage={currentPage!}
                totalPages={totalPages!}
                totalItems={totalItems!}
                pageSize={pageSize!}
                onPageChange={onPageChange!}
                disabled={isLoading || isRefreshing}
              />
            )}
            {onRefresh && (
              <IconToggleButton
                icon={LuRefreshCw}
                iconSize={14}
                ariaLabel="Atualizar lista"
                variant="ghost"
                scheme="neutral"
                size="sm"
                isLoading={isRefreshing}
                onClick={onRefresh}
              />
            )}
          </div>
        </div>
      )}

      <div className={styles.tableWrapper}>
        <table
          className={clsx(
            styles.table,
            hasFlex && styles.tableAuto,
            tableClassName,
          )}
        >
          <colgroup>
            {columns.map((col) => (
              <col
                key={col.key}
                style={getColStyle(col)}
                className={
                  col.hideBelow ? HIDE_CLASS[col.hideBelow] : undefined
                }
              />
            ))}
          </colgroup>

          <thead className={styles.thead}>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={clsx(
                    styles.th,
                    col.hideBelow && HIDE_CLASS[col.hideBelow],
                  )}
                  style={getCellStyle(col)}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className={styles.tbody}>
            {isLoading ? (
              loadingComponent ? (
                <tr>
                  <td colSpan={columns.length} className={styles.stateCell}>
                    {loadingComponent}
                  </td>
                </tr>
              ) : (
                Array.from({ length: skeletonRowCount }).map((_, i) => (
                  <tr key={`skeleton-${i}`} className={styles.skeletonRow}>
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={clsx(
                          styles.td,
                          col.hideBelow && HIDE_CLASS[col.hideBelow],
                        )}
                        style={getCellStyle(col)}
                      >
                        <div className={styles.skeletonCell} />
                      </td>
                    ))}
                  </tr>
                ))
              )
            ) : isListEmpty ? (
              <tr>
                <td colSpan={columns.length} className={styles.stateCell}>
                  {emptyComponent ?? (
                    <p className={styles.emptyText}>Nenhum item encontrado.</p>
                  )}
                </td>
              </tr>
            ) : (
              items.map((item, index) => {
                const cells = renderRow(item, index);
                const rowClass =
                  typeof rowClassName === "function"
                    ? rowClassName(item, index)
                    : rowClassName;
                const trStyle =
                  typeof rowStyle === "function"
                    ? rowStyle(item, index)
                    : rowStyle;

                return (
                  <tr
                    key={index}
                    className={clsx(
                      styles.tr,
                      onRowClick && styles.trClickable,
                      rowClass,
                    )}
                    style={trStyle}
                    onClick={
                      onRowClick ? () => onRowClick(item, index) : undefined
                    }
                  >
                    {cells.map((cell, cellIndex) => {
                      const col = columns[cellIndex];
                      return (
                        <td
                          key={col?.key ?? cellIndex}
                          className={clsx(
                            styles.td,
                            col?.hideBelow && HIDE_CLASS[col.hideBelow],
                            cell.hideBelow && HIDE_CLASS[cell.hideBelow],
                          )}
                          style={getCellStyle(
                            col ?? {},
                            cell.tdProps?.style as React.CSSProperties,
                          )}
                          {...cell.tdProps}
                        >
                          {cell.content}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableList;
