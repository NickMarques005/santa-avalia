// Id default do droppable — exportado pra quem precisa comparar
// `over.id` num onDragEnd sem duplicar a string literal.
export const DEFAULT_DROP_TRASH_CAN_ID = "drop-trash-can";

export interface DropTrashCanProps {
  isVisible?: boolean;
  // Id do droppable — precisa ser único na página quando há mais de um
  // DndContext com lixeira simultânea. Default cobre o caso comum (1 por
  // tela).
  dropId?: string;
  // Cor aplicada à borda/ícone quando isOver=true. Default replica o
  // vermelho de perigo já usado no form-builder.
  activeColor?: string;
  className?: string;
}
