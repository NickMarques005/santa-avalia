export interface TagBatchInputProps {
  id?: string;
  staged: string[];
  onAddStaged: (name: string) => void;
  onRemoveStaged: (idx: number) => void;
  // Sem onCommit, a lista é o próprio valor (sem botão de confirmar o lote).
  onCommit?: () => void;
  commitLabel?: string;
  placeholder?: string;
  maxTagLength?: number;
  hint?: string;
  dismissibleHint?: boolean;
}
