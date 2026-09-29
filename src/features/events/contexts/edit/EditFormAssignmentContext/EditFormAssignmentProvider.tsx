import React, { useCallback, useMemo, useState } from "react";
import { EditFormAssignmentContext } from "./EditFormAssignmentContext";
import { EditFormAssignmentContextValue, EditFormAssignmentProviderProps } from "./types";
import { FormAssignment } from "@/features/form/types/form-assignment.types";

export const EditFormAssignmentProvider: React.FC<EditFormAssignmentProviderProps> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [assignment, setAssignment] = useState<FormAssignment | null>(null);
  const [projectId, setProjectId] = useState<string | null>(null);
  const [isPublished, setIsPublished] = useState(false);

  const open = useCallback(
    (a: FormAssignment, pId: string, published: boolean) => {
      setAssignment(a);
      setProjectId(pId);
      setIsPublished(published);
      setIsOpen(true);
    },
    [],
  );

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<EditFormAssignmentContextValue>(
    () => ({ isOpen, assignment, projectId, isPublished, open, close }),
    [isOpen, assignment, projectId, isPublished, open, close],
  );

  return (
    <EditFormAssignmentContext.Provider value={value}>
      {children}
    </EditFormAssignmentContext.Provider>
  );
};

EditFormAssignmentProvider.displayName = "EditFormAssignmentProvider";
