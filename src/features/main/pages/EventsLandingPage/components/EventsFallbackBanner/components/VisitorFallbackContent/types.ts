export interface VisitorFallbackContentProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  /** Enter ou botão "Buscar". */
  onSearchSubmit: () => void;
  viewAllTo: string;
}
