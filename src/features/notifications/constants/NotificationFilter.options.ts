import {
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/features/notifications/types/notification.types";
import { FilterOption } from "@/shared/types/components/filter.types";

export const notificationCategoryOptions: FilterOption<NotificationCategoryFilter>[] =
  [
    { label: "Todos", value: "all" },
    { label: "Eventos", value: "events" },
    { label: "Avaliações", value: "evaluations" },
    { label: "Solicitações", value: "requests" },
    { label: "Outros", value: "others" },
  ];

export const notificationReadOptions: FilterOption<NotificationReadFilter>[] = [
  { label: "Não lidos", value: "unread" },
];
