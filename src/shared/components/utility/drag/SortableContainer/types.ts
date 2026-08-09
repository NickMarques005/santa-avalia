import { DragAxis, SortableItem } from "@/shared/types/ui/drag.types";

export interface SortableContainerProps<T extends SortableItem> {
  items: T[];
  onReorder: (newItems: T[]) => void;
  children: React.ReactNode;
  // Distância mínima em pixels que o usuário precisa arrastar antes de ativar o drag. Padrão: 8.
  dragActivationDistance?: number;
  // Se true, o arraste é limitado ao elemento pai do SortableContainer. Se false, o arraste pode sair do container e flutuar livremente.
  limitToParentElement?: boolean;
  // Define o eixo de arraste permitido. "x" para horizontal, "y" para vertical, "both" para ambos.
  axis?: DragAxis;
  // Renderiza o item ativo dentro do DragOverlay durante o drag. Se
  // fornecido, o item original no fluxo normal fica como placeholder e o
  // overlay flutua livre sobre o layout, sem herdar a altura de vizinhos.
  renderOverlay?: (item: T) => React.ReactNode;
}