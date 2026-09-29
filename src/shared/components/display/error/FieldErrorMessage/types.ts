export interface FieldErrorMessageProps {
  // null/undefined/"" não renderiza nada — permite passar direto
  // errors.algumCampo?.message sem checagem prévia no caller
  message?: string | null;
  color?: "light" | "default" | string;
  className?: string;
}
