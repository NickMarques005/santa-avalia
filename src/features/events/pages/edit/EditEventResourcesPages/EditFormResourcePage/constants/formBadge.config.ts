import { IconType } from "react-icons";
import { LuFilePen, LuGlobe, LuArchive } from "react-icons/lu";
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

const STATUS_ICON: Record<FormStatus, IconType> = {
  draft: LuFilePen,
  published: LuGlobe,
  archived: LuArchive,
};

export const getFormStatusBadge = (status: FormStatus) => ({
  label: STATUS_LABEL[status],
  variant: STATUS_VARIANT[status],
  icon: STATUS_ICON[status],
});

export const getFormTypeLabel = (type: "single" | "event"): string =>
  type === "event" ? "Evento" : "Individual";
