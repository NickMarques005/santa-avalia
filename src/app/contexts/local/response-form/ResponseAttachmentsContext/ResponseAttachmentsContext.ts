import { createContext } from "react";
import { ResponseAttachmentsContextValue } from "./types";

export const ResponseAttachmentsContext = createContext<ResponseAttachmentsContextValue | null>(null);

ResponseAttachmentsContext.displayName = "ResponseAttachmentsContext";
