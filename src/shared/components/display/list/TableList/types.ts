import { ReactNode, CSSProperties, TdHTMLAttributes } from "react";

export interface TableListColumn {
  key: string;
  label: React.ReactNode;
  width?: string | number;
  minWidth?: string | number;
  maxWidth?: string | number;
  flex?: number;
  align?: "left" | "center" | "right";
  hideBelow?: "tablet" | "tabletSmall" | "mobileLarge" | "mobile";
}

export interface TableListCell {
  content: ReactNode;
  tdProps?: TdHTMLAttributes<HTMLTableCellElement>;
  hideBelow?: TableListColumn["hideBelow"];
}

export interface TableListProps<T extends object> {
  items: T[];
  renderRow: (item: T, index: number) => TableListCell[];
  columns: TableListColumn[];

  // Header do container
  title?: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;

  // Estados
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyComponent?: ReactNode;
  loadingComponent?: ReactNode;
  skeletonRowCount?: number;

  // Paginação compacta
  currentPage?: number;
  totalPages?: number;
  totalItems?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;

  // Row handlers
  onRowClick?: (item: T, index: number) => void;

  // Estilo
  containerClassName?: string;
  tableClassName?: string;
  // Classe por row — string estática ou função por item
  rowClassName?: string | ((item: T, index: number) => string);
  // Style inline por row — permite border-left dinâmico (ex: prioridade)
  rowStyle?: CSSProperties | ((item: T, index: number) => CSSProperties);
  style?: CSSProperties;
}
