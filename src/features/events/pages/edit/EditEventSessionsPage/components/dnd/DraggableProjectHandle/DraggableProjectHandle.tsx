import React from "react";
import clsx from "clsx";
import type { DraggableAttributes, DraggableSyntheticListeners } from "@dnd-kit/core";
import { LuGripHorizontal, LuGripVertical } from "react-icons/lu";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./DraggableProjectHandle.module.scss";

export interface DraggableProjectHandleProps {
  projectName: string;
  // O useDraggable agora vive em DraggableProjectCard (1 nível acima, em
  // volta do ProjectAssignableGroupCard inteiro) — este componente só
  // continua sendo o alvo visual do "pegador" (listeners/attributes ficam
  // restritos a este ícone, o resto do card não inicia o drag ao clicar).
  attributes?: DraggableAttributes;
  listeners?: DraggableSyntheticListeners;
  isDragging?: boolean;
}

// Ícone de "pegador" do drag de projeto inteiro na sidebar — arrastar aqui
// dispara o atalho "designar projeto inteiro" (todos os FormAssignments do
// projeto de uma vez, 1 chamada em lote).
const DraggableProjectHandle: React.FC<DraggableProjectHandleProps> = ({
  projectName,
  attributes,
  listeners,
  isDragging,
}) => {
  const { isLaptopDown } = useResponsive();

  return (
    <span
      className={clsx(styles.handle, isDragging && styles.dragging)}
      {...attributes}
      {...listeners}
      aria-label={`Arrastar projeto ${projectName} inteiro`}
    >
      {isLaptopDown ? <LuGripHorizontal size={16} /> : <LuGripVertical size={16} />}
    </span>
  );
};

export default DraggableProjectHandle;
