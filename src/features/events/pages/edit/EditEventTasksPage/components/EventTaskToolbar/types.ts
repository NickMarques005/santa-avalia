import { TaskPriorityFilter, TaskStatusFilter, TaskTimeRange } from "@/features/app/sub-features/event/hooks/edit/useEventTaskBehavior";

export interface EventTaskToolbarProps {
  timeRange: TaskTimeRange;
  onTimeRangeChange: (range: TaskTimeRange) => void;
  priorityFilter: TaskPriorityFilter;
  onPriorityFilterChange: (priority: TaskPriorityFilter) => void;
  statusFilter: TaskStatusFilter;
  onStatusFilterChange: (status: TaskStatusFilter) => void;
  onExport?: () => void;
}