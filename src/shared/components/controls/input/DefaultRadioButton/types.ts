export interface DefaultRadioButtonProps {
  id?: string;
  checked?: boolean;
  disabled?: boolean;
  /** Bloqueia a edição sem esmaecer (visualização de respostas). */
  readOnly?: boolean;
  color?: string;
  size?: number;
  onChange?: (checked: boolean) => void;
  /** Clique no radio já marcado (permite desmarcar). */
  onUncheck?: () => void;
  className?: string;
  name?: string;
  value?: string;
  ariaLabel?: string;
}