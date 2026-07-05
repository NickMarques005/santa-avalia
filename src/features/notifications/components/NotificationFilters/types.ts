import {
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/shared/types/features/notification/notification.types";

export type { NotificationCategoryFilter, NotificationReadFilter };

export interface NotificationFiltersProps {
  selected: NotificationCategoryFilter;
  onChange: (value: NotificationCategoryFilter) => void;
}
