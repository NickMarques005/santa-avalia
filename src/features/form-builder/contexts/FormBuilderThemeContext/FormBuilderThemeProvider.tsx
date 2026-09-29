import React, { useState, useCallback, useMemo, useEffect } from "react";
import { FormBuilderThemeContext } from "./FormBuilderThemeContext";
import { FormBuilderThemeProviderProps } from "./types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useCollaboration } from "@/shared/hooks/collaboration/useCollaboration";
import type { FormBuilderThemeTargetType } from "./types";

const THEME_PRESENCE_OBJECT_ID = "theme-sidebar";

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

  const collaborationEventId =
    formData?.type === "event" ? (formData.eventId ?? null) : null;
  const { entriesByObject, otherActiveActors, isSelfActive, announceStart, announceStop } =
    useCollaboration<FormBuilderThemeTargetType>(collaborationEventId, "form-theme");

  useEffect(() => {
    if (!isThemeSidebarOpen) return;
    announceStart("theme-sidebar", THEME_PRESENCE_OBJECT_ID);
    return () => announceStop(THEME_PRESENCE_OBJECT_ID);
  }, [isThemeSidebarOpen, announceStart, announceStop]);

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
      otherActiveActors,
      isSelfActive,
      entriesByObject,
      announceStart,
      announceStop,
    }),
    [
      theme,
      isThemeSidebarOpen,
      setThemeColor,
      openThemeSidebar,
      closeThemeSidebar,
      toggleThemeSidebar,
      otherActiveActors,
      isSelfActive,
      entriesByObject,
      announceStart,
      announceStop,
    ]
  );

  return (
    <FormBuilderThemeContext.Provider value={value}>
      {children}
    </FormBuilderThemeContext.Provider>
  );
};