import { SxProps, Theme } from "@mui/material";
import { FieldValues, Control, Path } from "react-hook-form";

export type AutoCompleteTheme =
  | "default"
  | "settings"
  | "form"
  | "admin"
  | "light"
  | "ocean"
  | "dark-default"
  | "dark-admin";

export type AutoCompleteVariant = "default" | "flat";
export type AutoCompleteTitleColor = "default" | "light" | "dark" | "custom";
export type AutoCompleteErrorColor = "default" | "light";

export interface AutoCompleteOption {
  id: string;
  label?: string;
  sublabel?: string;
  avatar?: string;
  disabled?: boolean;
}

interface MuiAutoCompleteInputControlledProps<
  TFieldValues extends FieldValues = FieldValues,
  TOption extends AutoCompleteOption = AutoCompleteOption,
> {
  controlled: true;
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  value?: never;
  onChange?: never;
  _optionType?: TOption;
}

interface MuiAutoCompleteInputUncontrolledProps<
  TOption extends AutoCompleteOption = AutoCompleteOption,
> {
  controlled?: false;
  name?: string;
  control?: never;
  value?: TOption | null;
  onChange?: (value: TOption | null) => void;
}

type MuiAutoCompleteInputBaseProps<
  TOption extends AutoCompleteOption = AutoCompleteOption,
> = {
  options: TOption[];
  inputValue?: string;
  onInputChange?: (value: string) => void;
  loading?: boolean;
  disabled?: boolean;
  freeSolo?: boolean;
  placeholder?: string;
  noOptionsText?: string;
  loadingText?: string;
  open?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  getOptionLabel?: (option: TOption | string) => string;
  isOptionEqualToValue?: (option: TOption, value: TOption) => boolean;
  renderOption?: (
    props: React.HTMLAttributes<HTMLLIElement>,
    option: TOption,
  ) => React.ReactNode;
  filterOptions?: (options: TOption[], inputValue: string) => TOption[];
  showTitle?: boolean;
  title?: string;
  titleColor?: AutoCompleteTitleColor;
  theme?: AutoCompleteTheme;
  variant?: AutoCompleteVariant;
  maxWidth?: string | number;
  errorMessage?: string;
  errorMessageColor?: AutoCompleteErrorColor;
  size?: "small" | "medium";
  sx?: SxProps<Theme>;
  listboxClassName?: string;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  inputRef?: React.Ref<HTMLInputElement>;
};

export type MuiAutoCompleteInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TOption extends AutoCompleteOption = AutoCompleteOption,
> = MuiAutoCompleteInputBaseProps<TOption> &
  (
    | MuiAutoCompleteInputControlledProps<TFieldValues, TOption>
    | MuiAutoCompleteInputUncontrolledProps<TOption>
  );
