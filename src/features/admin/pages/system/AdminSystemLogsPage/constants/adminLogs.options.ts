import { LuCircleAlert, LuInfo, LuTriangleAlert } from "react-icons/lu";
import type { IconType } from "react-icons";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { AdminLogCategory, AdminLogLevel } from "@/features/admin/types/adminOperations.types";

export const ALL = "all";

export type AdminLogLevelFilter = AdminLogLevel | typeof ALL;
export type AdminLogCategoryFilter = AdminLogCategory | typeof ALL;

// "info" são as ações registradas (ex.: ações de administradores) — por isso o rótulo "Ação".
export const LOG_LEVEL_CONFIG: Record<
  AdminLogLevel,
  { label: string; plural: string; icon: IconType; color: string; bg: string; border: string; bar: string }
> = {
  error: { label: "Erro", plural: "erros", icon: LuCircleAlert, color: "#dc2626", bg: "#fef2f2", border: "#fecaca", bar: "#f87171" },
  warn: { label: "Aviso", plural: "avisos", icon: LuTriangleAlert, color: "#b45309", bg: "#fffbeb", border: "#fde68a", bar: "#fbbf24" },
  info: { label: "Ação", plural: "ações", icon: LuInfo, color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe", bar: "#3b82f6" },
};

export const LOG_CATEGORY_LABEL: Record<AdminLogCategory, string> = {
  http: "Requisição",
  job: "Tarefa",
  admin: "Administração",
  system: "Sistema",
};

export const LOG_LEVEL_OPTIONS: SelectDropdownOption<AdminLogLevelFilter>[] = [
  { label: "Todos os níveis", value: ALL },
  ...(Object.keys(LOG_LEVEL_CONFIG) as AdminLogLevel[]).map((level) => ({ label: LOG_LEVEL_CONFIG[level].label, value: level })),
];

export const LOG_CATEGORY_OPTIONS: SelectDropdownOption<AdminLogCategoryFilter>[] = [
  { label: "Todas as categorias", value: ALL },
  ...(Object.keys(LOG_CATEGORY_LABEL) as AdminLogCategory[]).map((category) => ({ label: LOG_CATEGORY_LABEL[category], value: category })),
];

// A seção de logs do Sistema mostra só os últimos 7 dias (o banco guarda mais; o filtro de período saiu).
export const LOG_WINDOW_DAYS = 7;
