export interface TagBatchInputProps {
  id?: string;
  staged: string[];
  onAddStaged: (name: string) => void;
  onRemoveStaged: (idx: number) => void;
  onCommit: () => void;
  commitLabel?: string;
  placeholder?: string;
  maxTagLength?: number;
  hint?: string;
  dismissibleHint?: boolean;
}
