export interface DefaultDropZoneProps {
  id: string;
  children?: React.ReactNode;
  className?: string;
  onDropHint?: React.ReactNode; // conteúdo quando vazio
  onDrop?: (activeId: string | number) => void; // opcional: callback local, mas a lógica global fica no DndContext onDragEnd
};