import { FormThemeColor, FormThemeConfig } from "@/shared/types/features/form/form-theme.types";

export interface FormBuilderThemeContextValue {
  theme: FormThemeConfig;
  isThemeSidebarOpen: boolean;
  setThemeColor: (color: FormThemeColor) => void;
  openThemeSidebar: () => void;
  closeThemeSidebar: () => void;
  toggleThemeSidebar: () => void;
}

export interface FormBuilderThemeProviderProps {
  children: React.ReactNode;
  initialTheme?: FormThemeConfig;
}