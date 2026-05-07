export interface MoveToSectionFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  sections: Array<{ id: string; title: string }>;
  onConfirm: (targetSectionId: string) => void | Promise<void>;
  isLoading?: boolean;
  itemsCount?: number; // Quantidade de itens que serão movidos
}