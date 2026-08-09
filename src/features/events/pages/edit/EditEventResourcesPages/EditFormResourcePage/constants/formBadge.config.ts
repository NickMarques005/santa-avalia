import { FormStatus } from "@/features/form/types/form.types";
import { ResourceBadgeVariant } from "@/features/events/types/edit/resource/resource-overview.types";

const STATUS_LABEL: Record<FormStatus, string> = {
  draft: "Rascunho",
  published: "Publicado",
  archived: "Arquivado",
};

const STATUS_VARIANT: Record<FormStatus, ResourceBadgeVariant> = {
  draft: "neutral",
  published: "success",
  archived: "danger",
};

export const getFormStatusBadge = (status: FormStatus) => ({
  label: STATUS_LABEL[status],
  variant: STATUS_VARIANT[status],
});

export const getFormTypeLabel = (type: "single" | "event"): string =>
  type === "event" ? "Evento" : "Individual";
