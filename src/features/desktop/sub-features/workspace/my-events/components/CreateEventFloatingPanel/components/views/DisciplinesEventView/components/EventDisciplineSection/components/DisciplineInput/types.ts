export interface DisciplineInputProps {
  id?: string;
  staged: string[];
  onAddStaged: (name: string) => void;
  onRemoveStaged: (idx: number) => void;
  onCommit: () => void;
  maxTagLength?: number;
}