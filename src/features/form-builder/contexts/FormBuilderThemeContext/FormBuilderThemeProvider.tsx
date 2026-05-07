import React, { useState, useCallback, useMemo, useEffect } from "react";
import { FormBuilderThemeContext } from "./FormBuilderThemeContext";
import { FormBuilderThemeProviderProps } from "./types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";

export const FormBuilderThemeProvider: React.FC<FormBuilderThemeProviderProps> = ({
  children,
  initialTheme,
}) => {
  const theme = useFormBuilderStore((s) => s.theme);
  const setThemeColorStore = useFormBuilderStore((s) => s.setThemeColor);
  const setThemeStore = useFormBuilderStore((s) => s.setTheme);
  const formData = useFormBuilderStore((s) => s.formData);

  // Estado UI local
  const [isThemeSidebarOpen, setIsThemeSidebarOpen] = useState(false);

  /**
   * Sincroniza tema do formulário carregado
   * Quando form é carregado, aplica tema do form
   */
  useEffect(() => {
    if (formData?.theme) {
      setThemeStore(formData.theme);
    } else if (initialTheme) {
      setThemeStore(initialTheme);
    }
  }, [formData?.id]); // Só roda quando form muda

  const setThemeColor = useCallback((color: FormThemeColor) => {
    setThemeColorStore(color); // Store grava no histórico
  }, [setThemeColorStore]);

  const openThemeSidebar = useCallback(() => {
    setIsThemeSidebarOpen(true);
  }, []);

  const closeThemeSidebar = useCallback(() => {
    setIsThemeSidebarOpen(false);
  }, []);

  const toggleThemeSidebar = useCallback(() => {
    setIsThemeSidebarOpen((prev) => !prev);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isThemeSidebarOpen,
      setThemeColor,
      openThemeSidebar,
      closeThemeSidebar,
      toggleThemeSidebar,
    }),
    [theme, isThemeSidebarOpen, setThemeColor, openThemeSidebar, closeThemeSidebar, toggleThemeSidebar]
  );

  return (
    <FormBuilderThemeContext.Provider value={value}>
      {children}
    </FormBuilderThemeContext.Provider>
  );
};