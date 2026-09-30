// Controles do modo "publicar vários" que a página entrega para a barra de controles da lista
// (projetos e formulários compartilham o mesmo contrato).
export interface ResourcePublishModeControls {
  isActive: boolean;
  selectedCount: number;
  /** Itens da página aptos a publicar (os únicos selecionáveis). */
  selectableCount: number;
  isPublishing: boolean;
  onEnter: () => void;
  onConfirm: () => void;
  onCancel: () => void;
}
