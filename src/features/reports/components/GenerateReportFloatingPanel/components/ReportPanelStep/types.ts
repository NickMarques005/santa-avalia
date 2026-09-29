import type { ReactNode } from "react";

export interface ReportPanelStepProps {
  step: number;
  title: string;
  description?: string;
  optional?: boolean;
  // Passo recolhível (cabeçalho vira botão com chevron) — usado na Aparência.
  collapsible?: boolean;
  defaultExpanded?: boolean;
  // Ignorado quando `collapsible` (o cabeçalho inteiro é o botão).
  headerRight?: ReactNode;
  children: ReactNode;
}
