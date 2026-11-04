import { useContext } from "react";
import { GenerateReportPanelContext } from "./GenerateReportPanelContext";
import { GenerateReportPanelContextValue } from "./types";

export const useGenerateReportPanel = (): GenerateReportPanelContextValue => {
  const ctx = useContext(GenerateReportPanelContext);
  if (!ctx) {
    throw new Error("useGenerateReportPanel deve ser usado dentro de GenerateReportPanelProvider");
  }
  return ctx;
};
