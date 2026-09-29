import React from "react";
import { LuListChecks } from "react-icons/lu";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import type { ControlSize } from "@/shared/types/ui/control.types";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { getChecklistProgress } from "@/features/tasks/helpers/taskChecklist.helpers";

export interface ChecklistProgressBadgeProps {
  task: ManualTask;
  size?: ControlSize;
}

const DONE_COLOR = "#16a34a";
const DONE_BG = "rgba(22, 163, 74, 0.12)";
const PENDING_COLOR = "#4b5563";
const PENDING_BG = "#f3f4f6";

const ChecklistProgressBadge: React.FC<ChecklistProgressBadgeProps> = ({ task, size = "md" }) => {
  const progress = getChecklistProgress(task);
  if (!progress) return null;

  const isComplete = progress.done === progress.total;

  return (
    <CustomBadge
      icon={LuListChecks}
      label={`${progress.done}/${progress.total}`}
      color={isComplete ? DONE_COLOR : PENDING_COLOR}
      bgColor={isComplete ? DONE_BG : PENDING_BG}
      size={size}
    />
  );
};

export default ChecklistProgressBadge;
