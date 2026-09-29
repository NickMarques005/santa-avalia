import type { AssignedTaskUser } from "@/features/tasks/types/task.types";

export interface AssigneesFieldProps {
  eventId: string | null;
  value: AssignedTaskUser[];
  onChange: (assignees: AssignedTaskUser[]) => void;
  disabled?: boolean;
}
