export interface TablePaginationProps {
  currentPage: number;
  totalPages:  number;
  totalItems:  number;
  pageSize:    number;
  onPageChange: (page: number) => void;
  disabled?:   boolean;
  className?:  string;
}