export type NotificationFilterValue = "all" | "events" | "requests" | "forms" | "others";

export interface NotificationFiltersProps {
  selected: NotificationFilterValue;
  onChange: (value: NotificationFilterValue) => void;
}
