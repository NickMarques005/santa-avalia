// form-theme.types.ts
export type FormThemeColor =
  | "blue"
  | "purple"
  | "wine"
  | "red"
  | "orange"
  | "white"
  | "green"
  | "teal"
  | "indigo"
  | "yellow";

export interface FormThemeConfig {
  color?: FormThemeColor;
}
