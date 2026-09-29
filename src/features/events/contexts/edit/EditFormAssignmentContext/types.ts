import React from "react";
import { FormAssignment } from "@/features/form/types/form-assignment.types";

// Edição de 1 vínculo form×projeto já existente (accessMode/relativeWeight/
// gradedEvaluators). FormAssignment sozinho não carrega projectId de forma
// útil pro contexto de UI nem isPublished do projeto — por isso o contexto
// recebe os 3 juntos em open().
export interface EditFormAssignmentContextValue {
  isOpen: boolean;
  assignment: FormAssignment | null;
  projectId: string | null;
  isPublished: boolean;
  open: (assignment: FormAssignment, projectId: string, isPublished: boolean) => void;
  close: () => void;
}

export interface EditFormAssignmentProviderProps {
  children: React.ReactNode;
}
