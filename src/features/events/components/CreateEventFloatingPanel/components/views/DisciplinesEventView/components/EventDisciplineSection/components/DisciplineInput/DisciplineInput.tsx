import React from "react";
import { DisciplineInputProps } from "./types";
import TagBatchInput from "@/shared/components/controls/input/TagBatchInput";

const DisciplineInput: React.FC<DisciplineInputProps> = ({
  id,
  staged,
  onAddStaged,
  onRemoveStaged,
  onCommit,
  maxTagLength,
}) => {
  return (
    <TagBatchInput
      id={id}
      staged={staged}
      onAddStaged={onAddStaged}
      onRemoveStaged={onRemoveStaged}
      onCommit={onCommit}
      maxTagLength={maxTagLength}
      commitLabel="Adicionar"
      placeholder="Digite suas disciplinas aqui..."
      hint="Você pode adicionar múltiplas disciplinas antes de confirmar."
      dismissibleHint
    />
  );
};

export default DisciplineInput;