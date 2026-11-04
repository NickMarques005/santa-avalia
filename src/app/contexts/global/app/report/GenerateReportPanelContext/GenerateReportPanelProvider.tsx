import { ReactNode, useCallback, useMemo, useState } from "react";
import { GenerateReportPanelContext } from "./GenerateReportPanelContext";
import { GenerateReportPanelContextValue, GenerateReportPanelPayload } from "./types";

export const GenerateReportPanelProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [payload, setPayload] = useState<GenerateReportPanelPayload | null>(null);

  const open = useCallback((next: GenerateReportPanelPayload) => {
    setPayload(next);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<GenerateReportPanelContextValue>(
    () => ({ isOpen, payload, open, close }),
    [isOpen, payload, open, close],
  );

  return <GenerateReportPanelContext.Provider value={value}>{children}</GenerateReportPanelContext.Provider>;
};
