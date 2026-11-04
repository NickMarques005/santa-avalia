import { createContext } from "react";
import { GenerateReportPanelContextValue } from "./types";

export const GenerateReportPanelContext = createContext<GenerateReportPanelContextValue | null>(null);
