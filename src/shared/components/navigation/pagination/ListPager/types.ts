/** O `meta` de paginação que as listas do servidor devolvem. */
export interface ListPagerMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ListPagerProps {
  meta?: ListPagerMeta;
  page: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
  className?: string;
}
