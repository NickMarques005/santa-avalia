import { AppUser } from "@/features/user/types/user.types";

export interface SearchMembersSectionProps {
  search: string;
  onSearchChange: (value: string) => void;
  results: AppUser[];
  isSearching: boolean;
  selectedIds: Set<string>;
  onToggleSelect: (user: AppUser) => void;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  // Modo de seleção — marcar um card só o guarda como pendente (checkbox),
  // a adição de fato só acontece ao confirmar.
  selectionMode: boolean;
  onEnterSelectionMode: () => void;
  onCancelSelection: () => void;
  onConfirmSelection: () => void;
  pickedIds: Set<string>;
  onTogglePick: (user: AppUser) => void;
  pickedCount: number;
}
