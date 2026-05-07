import { useState, useCallback } from 'react';

interface UseQuestionToolboxSidebarBehaviorArgs {
  initialCollapsed?: boolean;
  initialOpen?: boolean;
}

interface UseQuestionToolboxSidebarBehaviorReturn {
  isOpen: boolean;
  collapsed: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  toggleCollapse: () => void;
  getSidebarWidth: () => number;
}

export const useQuestionToolboxSidebarBehavior = ({
  initialCollapsed = true,
  initialOpen = true,
}: UseQuestionToolboxSidebarBehaviorArgs = {}): UseQuestionToolboxSidebarBehaviorReturn => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [collapsed, setCollapsed] = useState(initialCollapsed);

  const open = useCallback(() => {
    setCollapsed(initialCollapsed);
    setIsOpen(true);
  }, [initialCollapsed]);

  const close = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => setCollapsed(true), 300);
  }, []);

  const toggle = useCallback(() => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  }, [isOpen, close, open]);

  const toggleCollapse = useCallback(() => {
    setCollapsed((prev) => !prev);
  }, []);

  const getSidebarWidth = useCallback(() => {
    if (!isOpen) return 0;
    return collapsed ? 80 : 300;
  }, [isOpen, collapsed]);

  return {
    isOpen,
    collapsed,
    open,
    close,
    toggle,
    toggleCollapse,
    getSidebarWidth,
  };
};