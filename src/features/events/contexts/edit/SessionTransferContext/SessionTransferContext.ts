import { createContext } from "react";
import { SessionTransferContextValue } from "./types";

export const SessionTransferContext = createContext<SessionTransferContextValue | null>(null);
