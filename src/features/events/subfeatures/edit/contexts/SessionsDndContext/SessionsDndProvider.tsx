import React, { useCallback, useMemo, useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  DropAnimation,
  DropAnimationFunctionArguments,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import DropTrashCan from "@/shared/components/utility/drag/DropTrashCan";
import { DEFAULT_DROP_TRASH_CAN_ID } from "@/shared/components/utility/drag/DropTrashCan/types";
import { useSessionsEditingPresence } from "@/features/events/subfeatures/edit/contexts/SessionsEditingPresenceContext";
import { SessionsDndContext } from "./SessionsDndContext";
import { SessionsDndContextValue, SessionsDndProviderProps } from "./types";
import { parseSessionsDragId } from "@/features/events/helpers/session/sessionsDnd.helpers";
import { resolveSessionsDragEnd } from "@/features/events/helpers/session/sessionsDragHandlers.helpers";
import SessionCardDragOverlay from "@/features/events/subfeatures/edit/components/SessionCardDragOverlay";

// Kanban simples (mover-entre-containers), não lista ordenável — por isso
// useDraggable/useDroppable puros do dnd-kit bastam, sem SortableContext
// (ver progress/RDN-3H-event-sessions.md §4). Único "tipo" de droppable
// (colunas de sessão), então pointerWithin já resolve colisão sem detecção
// fatiada por tipo como no Form Builder.
export const SessionsDndProvider: React.FC<SessionsDndProviderProps> = ({
  children,
  assignments,
  projectGroups,
  onMove,
  onUnassign,
}) => {
  const [activeDragId, setActiveDragId] = useState<string | number | null>(null);
  // Controla a animação de soltura do DragOverlay: "bounce" é o padrão do
  // dnd-kit (volta pra posição de origem — correto quando o drop não fez
  // nada, ex: soltou fora de um alvo válido ou na própria sessão de
  // origem). "fade" é usado quando o drop foi acionável (vai mover/remover
  // de fato) — voltar pra origem nesse caso parecia um drag-and-drop
  // falho, mesmo o drop tendo sido bem-sucedido.
  const [dropOutcome, setDropOutcome] = useState<"bounce" | "fade">("bounce");
  const { announceStart, announceStop } = useSessionsEditingPresence();

  // Só anima opacity — o overlay já carrega um transform inline do dnd-kit
  // (translate3d até a posição do ponteiro); incluir "transform" nos
  // keyframes substituiria esse valor em vez de compor com ele. `fill:
  // "forwards"` é essencial aqui (dnd-kit também usa isso na animação
  // default, ver createDefaultDropAnimation em @dnd-kit/core): sem ele, a
  // Web Animations API por padrão volta o elemento pro estado ANTERIOR à
  // animação assim que ela termina (opacity: 1 de novo) até o React
  // desmontar o clone — esse flash de volta pra opaco bem no fim é o
  // "tilt"/salto esquisito reportado.
  const fadeDropAnimation: DropAnimation = useCallback(
    async ({ dragOverlay }: DropAnimationFunctionArguments) => {
      await dragOverlay.node.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 160,
        easing: "ease-out",
        fill: "forwards",
      }).finished;
    },
    [],
  );

  const assignmentsByProject = useMemo(() => {
    const map = new Map<string, typeof assignments>();
    for (const group of projectGroups) {
      map.set(group.projectId, group.assignments);
    }
    return map;
  }, [projectGroups]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveDragId(event.active.id);
    const drag = parseSessionsDragId(event.active.id);
    if (drag && drag.kind !== "sidebar-project") {
      announceStart("assignment-drag", drag.formAssignmentId);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragId(null);
    const overId = event.over?.id ?? null;
    const drag = parseSessionsDragId(event.active.id);
    if (drag && drag.kind !== "sidebar-project") {
      announceStop(drag.formAssignmentId);
    }

    if (overId === DEFAULT_DROP_TRASH_CAN_ID) {
      if (!drag) {
        setDropOutcome("bounce");
        return;
      }
      if (drag.kind === "session-assignment") {
        setDropOutcome("fade");
        onUnassign(drag.sessionId, drag.formAssignmentId);
        return;
      }
      if (drag.kind === "sidebar-assignment") {
        const item = assignments.find((a) => a.assignmentId === drag.formAssignmentId);
        if (item?.currentSessionId) {
          setDropOutcome("fade");
          onUnassign(item.currentSessionId, drag.formAssignmentId);
          return;
        }
      }
      setDropOutcome("bounce");
      return;
    }

    const resolved = resolveSessionsDragEnd(event.active.id, overId, assignmentsByProject);
    if (!resolved) {
      setDropOutcome("bounce");
      return;
    }
    setDropOutcome("fade");
    onMove(resolved.formAssignmentIds, resolved.targetSessionId);
  };

  const activeDrag = activeDragId != null ? parseSessionsDragId(activeDragId) : null;
  // Lixeira só faz sentido para drags que carregam um formAssignmentId
  // específico — "designar projeto inteiro" (sidebar-project) não tem uma
  // ação de "desdesignar tudo" equivalente por drag.
  const showTrashCan = !!activeDrag && activeDrag.kind !== "sidebar-project";

  const value = useMemo<SessionsDndContextValue>(() => ({ activeDragId }), [activeDragId]);

  return (
    <SessionsDndContext.Provider value={value}>
      <DndContext
        sensors={sensors}
        collisionDetection={pointerWithin}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={(event) => {
          setActiveDragId(null);
          setDropOutcome("bounce");
          const drag = parseSessionsDragId(event.active.id);
          if (drag && drag.kind !== "sidebar-project") {
            announceStop(drag.formAssignmentId);
          }
        }}
      >
        {children}
        <DropTrashCan isVisible={showTrashCan} />
        <DragOverlay dropAnimation={dropOutcome === "fade" ? fadeDropAnimation : undefined}>
          {activeDrag && (
            <SessionCardDragOverlay
              drag={activeDrag}
              assignments={assignments}
              projectGroups={projectGroups}
            />
          )}
        </DragOverlay>
      </DndContext>
    </SessionsDndContext.Provider>
  );
};

SessionsDndProvider.displayName = "SessionsDndProvider";
