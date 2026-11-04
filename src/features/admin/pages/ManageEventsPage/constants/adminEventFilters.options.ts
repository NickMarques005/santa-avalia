import { LuGlobe, LuCircleCheck } from "react-icons/lu";
import { TbArchive } from "react-icons/tb";
import type { CategoryItem } from "@/shared/types/controls/category.types";
import { EVENT_STATUS_CONFIG } from "@/shared/constants/component/event-status.map.labels";
import type { AdminEventLifecycleFilter } from "@/features/admin/types/adminEvent.types";
import type { AdminEventStatusFilterValue } from "../hooks/useAdminEventFilters";

export const ADMIN_EVENT_LIFECYCLE_CATEGORIES: CategoryItem<AdminEventLifecycleFilter>[] =
  [
    { label: "Todos", value: "all", icon: LuGlobe },
    { label: "Ativos", value: "active", icon: LuCircleCheck },
    { label: "Arquivados", value: "archived", icon: TbArchive },
  ];

export const ADMIN_EVENT_STATUS_CATEGORIES: CategoryItem<AdminEventStatusFilterValue>[] =
  [
    { label: "Todos os status", value: "all" },
    { label: EVENT_STATUS_CONFIG.draft.label, value: "draft" },
    { label: EVENT_STATUS_CONFIG.upcoming.label, value: "upcoming" },
    { label: EVENT_STATUS_CONFIG.in_progress.label, value: "in_progress" },
    { label: EVENT_STATUS_CONFIG.closed.label, value: "closed" },
    { label: EVENT_STATUS_CONFIG.completed.label, value: "completed" },
    { label: EVENT_STATUS_CONFIG.cancelled.label, value: "cancelled" },
  ];
