import { useCallback, useRef, useState, useMemo } from "react";
import { ClipboardMenuActionType } from "@/features/form-builder/types/form-builder-clipboard.types";

export interface SubmenuHandlerReturn {
  activeSubmenu: ClipboardMenuActionType | null;

  // Refs dos elementos de submenu renderizados
  submenuRefs: ReadonlyArray<React.RefObject<HTMLDivElement>>;

  // Refs dos elementos pai (para posicionamento do submenu)
  parentSubmenuRefs: React.RefObject<
    Map<ClipboardMenuActionType, HTMLDivElement>
  >;

  isSubmenuActive: (actionValue: ClipboardMenuActionType) => boolean;
  openSubmenu: (actionValue: ClipboardMenuActionType) => void;
  closeSubmenu: () => void;
  toggleSubmenu: (actionValue: ClipboardMenuActionType) => void;

  // Para registrar ref do elemento pai (itens do menu)
  setParentRef: (
    actionValue: ClipboardMenuActionType,
    element: HTMLDivElement | null
  ) => void;
  getParentRef: (actionValue: ClipboardMenuActionType) => HTMLDivElement | null;

  // Para registrar ref do submenu em si
  registerSubmenuRef: (
    actionValue: ClipboardMenuActionType
  ) => React.RefObject<HTMLDivElement>;
  getSubmenuRef: (
    actionValue: ClipboardMenuActionType
  ) => React.RefObject<HTMLDivElement> | null;
}

// Hook para gerenciar estados e referências de submenus
export function useSubmenuHandler(): SubmenuHandlerReturn {
  const [activeSubmenu, setActiveSubmenu] =
    useState<ClipboardMenuActionType | null>(null);

  // Map de refs dos pais (para posicionamento)
  const parentSubmenuRefs = useRef<
    Map<ClipboardMenuActionType, HTMLDivElement>
  >(new Map());

  // Map de refs dos submenus (para click outside)
  const submenuRefsMap = useRef<
    Map<ClipboardMenuActionType, React.RefObject<HTMLDivElement>>
  >(new Map());

  const isSubmenuActive = useCallback(
    (actionValue: ClipboardMenuActionType) => activeSubmenu === actionValue,
    [activeSubmenu]
  );

  const openSubmenu = useCallback((actionValue: ClipboardMenuActionType) => {
    setActiveSubmenu(actionValue);
  }, []);

  const closeSubmenu = useCallback(() => {
    setActiveSubmenu(null);
  }, []);

  const toggleSubmenu = useCallback((actionValue: ClipboardMenuActionType) => {
    setActiveSubmenu((prev) => (prev === actionValue ? null : actionValue));
  }, []);

  // Gerenciar refs dos PAIS (para posicionamento)
  const setParentRef = useCallback(
    (actionValue: ClipboardMenuActionType, element: HTMLDivElement | null) => {
      if (element) {
        parentSubmenuRefs.current.set(actionValue, element);
      } else {
        parentSubmenuRefs.current.delete(actionValue);
      }
    },
    []
  );

  const getParentRef = useCallback(
    (actionValue: ClipboardMenuActionType): HTMLDivElement | null => {
      return parentSubmenuRefs.current.get(actionValue) || null;
    },
    []
  );

  // CORREÇÃO PRINCIPAL: Criar refs dos submenus de forma eager
  const registerSubmenuRef = useCallback(
    (actionValue: ClipboardMenuActionType): React.RefObject<HTMLDivElement> => {
      // Se já existe, retorna o existente
      const existing = submenuRefsMap.current.get(actionValue);
      if (existing) return existing;

      // Cria novo ref e registra IMEDIATAMENTE
      const newRef = { current: null } as unknown as React.RefObject<HTMLDivElement>;
      submenuRefsMap.current.set(actionValue, newRef);
      return newRef;
    },
    []
  );

  const getSubmenuRef = useCallback(
    (
      actionValue: ClipboardMenuActionType
    ): React.RefObject<HTMLDivElement> | null => {
      return submenuRefsMap.current.get(actionValue) || null;
    },
    []
  );

  const submenuRefsArray = useMemo(() => {
    return Array.from(submenuRefsMap.current.values());
  }, [activeSubmenu]); // Recalcula quando submenu ativo muda

  return {
    activeSubmenu,
    submenuRefs: submenuRefsArray,
    parentSubmenuRefs,
    isSubmenuActive,
    openSubmenu,
    closeSubmenu,
    toggleSubmenu,
    setParentRef,
    getParentRef,
    registerSubmenuRef,
    getSubmenuRef,
  };
}
