export interface BinUsersControlsProps {
  searchQuery:    string;
  setSearchQuery: (v: string) => void;
  className?:     string;
  // Ações globais
  onRestoreAll?: () => void;
  onEmptyBin?:   () => void;
  onExport?:     () => void;
  // Loading estados globais
  isRestoreAllLoading?: boolean;
  isEmptyBinLoading?:   boolean;
  isExporting?:         boolean;
  // Seleção
  selectionMode?:        boolean;
  selectionCount?:       number;
  onEnterSelectionMode?: () => void;
  onExitSelectionMode?:  () => void;
  onBulkRestore?:        () => void;
  onBulkDelete?:         () => void;
}