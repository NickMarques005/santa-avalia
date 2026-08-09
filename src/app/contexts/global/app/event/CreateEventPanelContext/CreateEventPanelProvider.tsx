import { ReactNode } from "react";
import { CreateEventPanelContext } from "./CreateEventPanelContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";

export const CreateEventPanelProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { isOpen, open, close, toggle } = useSimpleToggle();

  return (
    <CreateEventPanelContext.Provider value={{ isOpen, open, close, toggle }}>
      {children}
    </CreateEventPanelContext.Provider>
  );
};
