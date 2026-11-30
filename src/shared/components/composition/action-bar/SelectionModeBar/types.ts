// Controles de um modo de seleção em lote que a página entrega para a barra de controles da lista
export interface SelectionModeControls {
  isActive: boolean;
  selectedCount: number;
  // Itens da página aptos à ação (os únicos marcáveis)
  selectableCount: number;
  isRunning: boolean;
  onEnter: () => void;
  onConfirm: () => void;
  onCancel: () => void;
}
