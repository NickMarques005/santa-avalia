import {
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/features/notifications/types/notification.types";

export type { NotificationCategoryFilter, NotificationReadFilter };

export interface NotificationFiltersProps {
  selected: NotificationCategoryFilter;
  onChange: (value: NotificationCategoryFilter) => void;
}
