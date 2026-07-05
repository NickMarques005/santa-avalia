import { ReactNode, useCallback, useEffect, useState } from "react";
import { CreateEventPanelContext } from "./CreateEventPanelContext";

export const CreateEventPanelProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((s) => !s), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <CreateEventPanelContext.Provider value={{ isOpen, open, close, toggle }}>
      {children}
    </CreateEventPanelContext.Provider>
  );
};
