import type { ReactNode } from "react";

export interface ReportPanelStepProps {
  step: number;
  // Âncora pra navegação do stepper da página `/criar` e destaque do passo em andamento.
  id?: string;
  active?: boolean;
  // Passo ainda não liberado (o anterior não foi concluído): só o cabeçalho, esmaecido.
  locked?: boolean;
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
