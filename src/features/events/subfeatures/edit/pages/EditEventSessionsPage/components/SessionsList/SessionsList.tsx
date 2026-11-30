import React from "react";
import { SessionsDndProvider } from "@/features/events/subfeatures/edit/contexts/SessionsDndContext";
import {
  buildSessionAssignmentDragId,
  buildSidebarAssignmentDragId,
} from "@/features/events/helpers/session/sessionsDnd.helpers";
import { getEvaluatorsOutsideWindow } from "@/features/events/helpers/session/evaluatorScheduleConsistency.helper";
import FormAssignmentSessionCard from "../cards/FormAssignmentSessionCard";
import SessionColumn from "../SessionColumn";
import SessionAssignableSidebar from "../SessionAssignableSidebar";
import DraggableAssignmentCard from "../dnd/DraggableAssignmentCard";
import DroppableSessionBody from "../dnd/DroppableSessionBody";
import styles from "./SessionsList.module.scss";
import { SessionsListProps } from "./types";

const SessionsList: React.FC<SessionsListProps> = ({
  sessions,
  assignments,
  assignmentsBySession,
  projectGroups,
  period,
  now,
  eventStatus,
  onMove,
  onUnassign,
  onRemoveAll,
  onRemoveProjectFromSession,
  onUpdateSession,
  isRemovingAll,
  isRemovingProjectFromSession,
  isUpdatingSession,
  isEditMode,
  structureLocked = false,
  sidebarOpen,
  onCloseSidebar,
}) => {
  const canRearrange = isEditMode && !structureLocked;
  const columns = (
    <div className={styles.list}>
      {sessions.map((session) => {
        const sessionAssignments = assignmentsBySession.get(session.id) ?? [];
        return (
          <SessionColumn
            key={session.id}
            session={session}
            assignments={sessionAssignments}
            now={now}
            eventStatus={eventStatus}
            onRemoveAll={() => onRemoveAll(session.id)}
            isRemovingAll={isRemovingAll}
            onRemoveProject={
              onRemoveProjectFromSession
                ? (projectId) => onRemoveProjectFromSession(session.id, projectId)
                : undefined
            }
            isRemovingProject={isRemovingProjectFromSession}
            period={period}
            onUpdateSession={onUpdateSession}
            isUpdatingSession={isUpdatingSession}
            isEditMode={isEditMode}
            bodyWrapper={
              canRearrange
                ? (children) => (
                    <DroppableSessionBody sessionId={session.id}>
                      {children}
                    </DroppableSessionBody>
                  )
                : undefined
            }
            renderAssignment={(item) => {
              const hasScheduleConflict =
                getEvaluatorsOutsideWindow(item.gradedEvaluators, session).length > 0;
              return canRearrange ? (
                <DraggableAssignmentCard
                  key={item.assignmentId}
                  item={item}
                  dragId={buildSessionAssignmentDragId(session.id, item.assignmentId)}
                  onUnassign={
                    item.isPending ? undefined : () => onUnassign(session.id, item.assignmentId)
                  }
                  isPending={item.isPending}
                  hasScheduleConflict={hasScheduleConflict}
                />
              ) : (
                <FormAssignmentSessionCard
                  key={item.assignmentId}
                  item={item}
                  hasScheduleConflict={hasScheduleConflict}
                />
              );
            }}
          />
        );
      })}
    </div>
  );

  // Presença de colaboração (SessionsEditingPresenceProvider) agora é
  // montada 1 nível acima, em EditEventSessionsPage — cobre também a
  // SessionsToolbar (CollaboratorStack), que fica fora desta árvore.
  if (!canRearrange) {
    return columns;
  }

  return (
    <SessionsDndProvider
      assignments={assignments}
      projectGroups={projectGroups}
      onMove={onMove}
      onUnassign={onUnassign}
    >
      <div className={styles.editLayout}>
        <div className={styles.main}>{columns}</div>

        <SessionAssignableSidebar
          open={sidebarOpen}
          onClose={onCloseSidebar}
          projectGroups={projectGroups}
          renderAssignment={(item) => (
            <DraggableAssignmentCard
              key={item.assignmentId}
              item={item}
              dragId={buildSidebarAssignmentDragId(item.assignmentId)}
              showAssignedBadge
            />
          )}
        />
      </div>
    </SessionsDndProvider>
  );
};

export default SessionsList;
