export interface BinUsersControlsProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  className?: string;
  onRestoreAll?: () => void;
  onEmptyBin?: () => void;
  onExport?: () => void;
  isRestoreAllLoading?: boolean;
  isEmptyBinLoading?: boolean;
  isExporting?: boolean;
}
 