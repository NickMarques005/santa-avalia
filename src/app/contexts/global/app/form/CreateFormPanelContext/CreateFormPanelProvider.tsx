import { ReactNode } from "react";
import { CreateFormPanelContext } from "./CreateFormPanelContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";

export const CreateFormPanelProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { isOpen, open, close, toggle } = useSimpleToggle();

  return (
    <CreateFormPanelContext.Provider value={{ isOpen, open, close, toggle }}>
      {children}
    </CreateFormPanelContext.Provider>
  );
};
