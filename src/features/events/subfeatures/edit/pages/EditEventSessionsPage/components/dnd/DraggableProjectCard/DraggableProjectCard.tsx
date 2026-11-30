import React, { ReactNode } from "react";
import clsx from "clsx";
import { useDraggable } from "@dnd-kit/core";
import { buildSidebarProjectDragId } from "@/features/events/helpers/session/sessionsDnd.helpers";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ProjectAssignableGroupCard from "../../cards/ProjectAssignableGroupCard";
import DraggableProjectHandle from "../DraggableProjectHandle";
import styles from "./DraggableProjectCard.module.scss";
import type {
  SessionAssignableProjectGroup,
  SessionFormAssignmentItem,
} from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface DraggableProjectCardProps {
  group: SessionAssignableProjectGroup;
  renderAssignment: (item: SessionFormAssignmentItem) => ReactNode;
  isFullyAssigned?: boolean;
}

// Wrapper fino de dnd-kit em volta do ProjectAssignableGroupCard inteiro —
// mesma ideia do DraggableAssignmentCard (drag só ativa a partir do
// pegador, mas o card inteiro reage ao isDragging). Antes só o ícone do
// handle esmaecia durante o drag; o resto do card (que pode ter N
// formulários expandidos, altura variável) continuava 100% visível ao lado
// do DragOverlay seguindo o ponteiro — as duas cópias ao mesmo tempo. Como
// a altura do card é variável (grupo expandido), um placeholder tipo
// DropBackground exigiria medir a altura real; esmaecer o card inteiro
// resolve a duplicidade visual sem essa complexidade.
const DraggableProjectCard: React.FC<DraggableProjectCardProps> = ({
  group,
  renderAssignment,
  isFullyAssigned,
}) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: buildSidebarProjectDragId(group.projectId),
  });
  const { isLaptopDown } = useResponsive();

  const handle = (
    <DraggableProjectHandle
      projectName={group.projectName}
      attributes={attributes}
      listeners={listeners}
      isDragging={isDragging}
    />
  );

  return (
    <div ref={setNodeRef} className={clsx(isDragging && styles.dragging)}>
      <ProjectAssignableGroupCard
        group={group}
        renderAssignment={renderAssignment}
        headerTrailingSlot={isLaptopDown ? undefined : handle}
        topHandleSlot={isLaptopDown ? handle : undefined}
        isFullyAssigned={isFullyAssigned}
        defaultExpanded={!isFullyAssigned}
        isEditMode
      />
    </div>
  );
};

export default DraggableProjectCard;
