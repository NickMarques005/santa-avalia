import {
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/shared/types/features/notification/notification.types";
import { FilterOption } from "@/shared/types/components/filter.types";

export const notificationCategoryOptions: FilterOption<NotificationCategoryFilter>[] =
  [
    { label: "Todos", value: "all" },
    { label: "Eventos", value: "events" },
    { label: "Solicitações", value: "requests" },
    { label: "Formulários", value: "forms" },
    { label: "Outros", value: "others" },
  ];

export const notificationReadOptions: FilterOption<NotificationReadFilter>[] = [
  { label: "Não lidos", value: "unread" },
];
