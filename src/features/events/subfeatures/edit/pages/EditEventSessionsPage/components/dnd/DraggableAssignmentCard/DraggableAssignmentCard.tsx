import React from "react";
import clsx from "clsx";
import { useDraggable } from "@dnd-kit/core";
import { LuCalendarPlus, LuGripHorizontal, LuGripVertical, LuX } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useAssignToSessionPanel } from "@/features/events/subfeatures/edit/contexts/AssignToSessionPanelContext";
import DropBackground from "@/shared/components/utility/drag/DropBackground";
import FormAssignmentSessionCard from "../../cards/FormAssignmentSessionCard";
import styles from "./DraggableAssignmentCard.module.scss";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface DraggableAssignmentCardProps {
  item: SessionFormAssignmentItem;
  // Id composto já resolvido pelo caller (sidebar-assignment:... na
  // sidebar, session-assignment:sessionId:... dentro de uma coluna) — ver
  // sessionsDnd.helpers.ts.
  dragId: string;
  // Só passado pelas instâncias dentro de uma sessão — remover um item sem
  // precisar arrastar não é uma "designação" (não é o ComboBox que foi
  // removido), é uma ação de exclusão pontual que continua fazendo sentido
  // ao lado do handle de drag.
  onUnassign?: () => void;
  // Repassado direto pro FormAssignmentSessionCard — só true nas instâncias
  // da sidebar
  showAssignedBadge?: boolean;
  // Cópia local otimista ainda não confirmada (ver
  // session-assignable-item.types.ts) — card fica esmaecido e inerte (sem
  // handle de drag, sem ações), já que ainda não existe de fato nessa
  // sessão até a mutation/confirmação terminar.
  isPending?: boolean;
  // Repassado direto pro FormAssignmentSessionCard — calculado pelo caller
  // (SessionsList, que conhece a sessão desta coluna), ver
  // evaluatorScheduleConsistency.helper.ts.
  hasScheduleConflict?: boolean;
}

// Wrapper fino de dnd-kit em volta do card puramente apresentacional.
const DraggableAssignmentCard: React.FC<DraggableAssignmentCardProps> = ({
  item,
  dragId,
  onUnassign,
  showAssignedBadge,
  isPending = false,
  hasScheduleConflict,
}) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: dragId,
    disabled: isPending,
  });
  // Em telas estreitas a alça vertical do lado direito vira um alvo de
  // toque pequeno e espreme o texto — nesse caso ela sobe para uma faixa
  // horizontal no topo do card (ver FormAssignmentSessionCard.topHandleSlot).
  const { isLaptopDown } = useResponsive();
  const { openPicker } = useAssignToSessionPanel();

  const handle = !isPending && (
    <span
      className={styles.handle}
      {...listeners}
      aria-label={`Arrastar ${item.formTitle}`}
    >
      {isLaptopDown ? <LuGripHorizontal size={16} /> : <LuGripVertical size={16} />}
    </span>
  );

  const assignButton = !isPending && (
    <ControlTooltipWrapper title="Adicionar a outra sessão">
      <Button
        iconOnly
        leftIcon={LuCalendarPlus}
        variant="outline"
        scheme="neutral"
        size="xs"
        aria-label={`Adicionar ${item.formTitle} a outra sessão`}
        onClick={() => openPicker(item)}
      />
    </ControlTooltipWrapper>
  );

  const removeButton = !isPending && onUnassign && (
    <ControlTooltipWrapper title="Remover desta sessão">
      <Button
        iconOnly
        leftIcon={LuX}
        variant="outline"
        scheme="danger"
        size="xs"
        aria-label={`Remover ${item.formTitle} desta sessão`}
        onClick={onUnassign}
      />
    </ControlTooltipWrapper>
  );

  return (
    <div
      ref={setNodeRef}
      className={clsx(isPending && styles.pending)}
      title={isPending ? "Aguardando confirmação..." : undefined}
      {...(isPending ? {} : attributes)}
    >
      {isDragging ? (
        // Enquanto arrasta, o card original vira um placeholder em vez de
        // continuar mostrando o card esmaecido: evita ter 2 cópias visíveis
        // do mesmo item ao mesmo tempo (o original aqui + o DragOverlay
        // seguindo o ponteiro), mas preserva o espaço no lugar (sem
        // reflow/salto na lista quando o drag cancela e ele volta).
        <DropBackground minHeight={64} />
      ) : (
        <FormAssignmentSessionCard
          item={item}
          isEditMode
          showAssignedBadge={showAssignedBadge}
          hasScheduleConflict={hasScheduleConflict}
          topHandleSlot={isLaptopDown && handle ? handle : undefined}
          trailingSlot={
            isPending ? undefined : (
              <div className={styles.trailingActions}>
                {assignButton}
                {removeButton}
                {!isLaptopDown && handle}
              </div>
            )
          }
        />
      )}
    </div>
  );
};

export default DraggableAssignmentCard;
