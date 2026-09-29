import { EventPeriod } from "@/shared/types/features/period/period.types";

// Shape mínimo lido via useFormContext pelos hooks/subcomponentes deste
// diretório — tanto CreateEventFormValues quanto EditEventInfoFormValues têm
// um campo "period" estruturalmente compatível com EventPeriod, o que permite
// reutilizar os mesmos hooks/UI nos dois formulários sem duplicar lógica.
export interface EventPeriodFormFields {
  period: EventPeriod;
}
