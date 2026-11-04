import { ReactNode } from "react";
import { GenerateReportPanelProvider } from "./GenerateReportPanelContext";

export const ReportProviderGroup = ({ children }: { children: ReactNode }) => (
  <GenerateReportPanelProvider>{children}</GenerateReportPanelProvider>
);
