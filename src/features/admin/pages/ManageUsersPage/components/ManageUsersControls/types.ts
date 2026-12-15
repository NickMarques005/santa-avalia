import { IconType } from "react-icons";

export interface ManageUsersControlsProps {
  categories: Array<{
    label: string;
    value: string;
    icon: IconType;
  }>;
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  className?: string;
  onCreateUser?: (payload?: unknown) => void;
  onExport?: () => void;
  onOpenAccessPolicy?: () => void;
  isExporting?: boolean;
  pendingRequestCount?: number;
  // Seleção
  selectionMode?: boolean;
  selectionCount?: number;
  onEnterSelectionMode?: () => void;
  onExitSelectionMode?: () => void;
  onBulkDelete?: () => void;
  // Filtro de emails não verificados
  emailUnverifiedOnly?: boolean;
  onToggleEmailUnverifiedOnly?: () => void;
}
