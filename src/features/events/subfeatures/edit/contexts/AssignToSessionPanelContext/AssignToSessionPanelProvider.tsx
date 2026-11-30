import React, { useCallback, useMemo, useState } from "react";
import AssignToSessionFloatingPanel from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/components/AssignToSessionFloatingPanel";
import { AssignToSessionPanelContext } from "./AssignToSessionPanelContext";
import { AssignToSessionPanelContextValue, AssignToSessionPanelProviderProps } from "./types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export const AssignToSessionPanelProvider: React.FC<AssignToSessionPanelProviderProps> = ({
  children,
  sessions,
  period,
  onAssign,
}) => {
  const [pendingItem, setPendingItem] = useState<SessionFormAssignmentItem | null>(null);

  const openPicker = useCallback((item: SessionFormAssignmentItem) => {
    setPendingItem(item);
  }, []);
  const close = useCallback(() => setPendingItem(null), []);

  const handleSelectSession = (sessionId: string) => {
    if (!pendingItem) return;
    onAssign([pendingItem.assignmentId], sessionId);
    close();
  };

  const value = useMemo<AssignToSessionPanelContextValue>(
    () => ({ openPicker }),
    [openPicker],
  );

  return (
    <AssignToSessionPanelContext.Provider value={value}>
      {children}

      <AssignToSessionFloatingPanel
        isOpen={pendingItem != null}
        item={pendingItem}
        sessions={sessions}
        period={period}
        onClose={close}
        onSelectSession={handleSelectSession}
      />
    </AssignToSessionPanelContext.Provider>
  );
};

AssignToSessionPanelProvider.displayName = "AssignToSessionPanelProvider";
