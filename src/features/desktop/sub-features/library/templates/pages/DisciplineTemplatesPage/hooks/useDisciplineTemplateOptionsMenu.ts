import { useCallback, useState } from "react";

export const useDisciplineTemplateOptionsMenu = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleToggleMenu = useCallback((id?: string) => {
    setSelectedId(prev => (prev === id ? null : (id ?? null)));
  }, []);

  const isMenuOpen = Boolean(selectedId);

  return {
    selectedId,
    isMenuOpen,
    handleToggleMenu,
    closeMenu: () => setSelectedId(null),
  };
};