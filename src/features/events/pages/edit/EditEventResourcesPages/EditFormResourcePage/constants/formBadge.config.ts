import { FormStatus } from "@/features/form/types/form.types";
import {
  FORM_STATUS_ICON,
  FORM_STATUS_LABEL,
  FORM_STATUS_VARIANT,
} from "@/features/form/constants/formOverview.constants";

// Rótulo/cor/ícone vêm de formOverview.constants (fonte única, também usada pelo card e pela tabela do overview).
export const getFormStatusBadge = (status: FormStatus) => ({
  label: FORM_STATUS_LABEL[status],
  variant: FORM_STATUS_VARIANT[status],
  icon: FORM_STATUS_ICON[status],
});

export const getFormTypeLabel = (type: "single" | "event"): string =>
  type === "event" ? "Evento" : "Individual";
