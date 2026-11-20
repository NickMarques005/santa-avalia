import { SxProps, Theme } from "@mui/material";

export interface StandaloneMuiTimePickerProps {
  value: string | undefined | null;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  minutesStep?: number;
  /** Mostra o botão de limpar no campo. */
  clearable?: boolean;
  textFieldSx?: SxProps<Theme>;
  className?: string;
  // Cor de destaque (input focado + popup) no lugar do vermelho do app — ex.: themeColor do formulário.
  accentColor?: string;
}