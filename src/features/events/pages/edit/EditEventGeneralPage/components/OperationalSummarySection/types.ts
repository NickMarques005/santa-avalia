// components/OperationalSummarySection/types.ts

import { AcademicEvent } from "@/shared/types/features/event/event.types";

export interface OperationalSummarySectionProps {
  event: AcademicEvent;
  pendingTasksCount: number;
  unreadActivitiesCount: number;
  progress: number;
  completedTaskCount: number;
  totalTaskCount: number;
}