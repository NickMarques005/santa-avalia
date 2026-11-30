export interface CustomControlRowProps {
  id?: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  control: React.ReactNode;
  className?: string;
  compact?: boolean;
  hasDivider?: boolean;
  // Controle abaixo do texto, na largura toda (listas de opções, campos largos).
  stacked?: boolean;
}