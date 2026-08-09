import { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { PeriodValidationIssue, validateEventPeriod } from "@/features/events/helpers/eventPeriodValidation";

// Wrapper de hook para uso dentro de componentes (ex: ComputeSummary).
// A lógica de fato mora em validatePeriod — função pura, reutilizável
// também fora de componentes (handlers de submit, testes, outras telas
// que editem period fora do fluxo de criação de evento).
export function useEventPeriodValidation(
  slots: EventPeriodSlot[] = [],
  startDate?: string | null,
  endDate?: string | null,
): PeriodValidationIssue[] {
  return validateEventPeriod(slots, startDate, endDate);
}