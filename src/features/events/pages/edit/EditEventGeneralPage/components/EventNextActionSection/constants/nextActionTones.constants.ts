import type { ButtonScheme } from "@/shared/types/components/toggle.types";
import type { NextActionTone } from "../types";

// Esquema do botão da CTA acompanha o tom da seção
export const NEXT_ACTION_BUTTON_SCHEME: Record<NextActionTone, ButtonScheme> = {
  brand: "primary",
  success: "success",
  warning: "warning",
  neutral: "neutral",
};
