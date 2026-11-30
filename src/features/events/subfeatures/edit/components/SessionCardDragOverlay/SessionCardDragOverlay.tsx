import React from "react";
import { LuFolder } from "react-icons/lu";
import DragOverlayShell from "@/shared/components/utility/drag/DragOverlayShell";
import FormAssignmentSessionCard from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/components/cards/FormAssignmentSessionCard";
import styles from "./SessionCardDragOverlay.module.scss";
import { SessionCardDragOverlayProps } from "./types";

// Conteúdo renderizado dentro de <DragOverlay> (dnd-kit) — segue o
// ponteiro durante o drag. Card único pro caso comum (1 vínculo), badge com
// contagem para o atalho "designar projeto inteiro" (não dá pra empilhar N
// cards de verdade sem poluir a tela). DragOverlayShell cuida do
// posicionamento/z-index genérico; .wrapper aqui é só o visual do card.
const SessionCardDragOverlay: React.FC<SessionCardDragOverlayProps> = ({
  drag,
  assignments,
  projectGroups,
}) => {
  if (drag.kind === "sidebar-project") {
    const group = projectGroups.find((g) => g.projectId === drag.projectId);
    if (!group) return null;
    return (
      <DragOverlayShell>
        <div className={styles.wrapper}>
          <div className={styles.projectBadge}>
            <LuFolder size={16} />
            <span>{group.projectName}</span>
            <span className={styles.countPill}>{group.assignments.length}</span>
          </div>
        </div>
      </DragOverlayShell>
    );
  }

  const item = assignments.find((a) => a.assignmentId === drag.formAssignmentId);
  if (!item) return null;

  return (
    <DragOverlayShell>
      <div className={styles.wrapper}>
        <FormAssignmentSessionCard item={item} compact isEditMode />
      </div>
    </DragOverlayShell>
  );
};

export default SessionCardDragOverlay;
