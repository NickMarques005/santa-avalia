import { createContext } from "react";
import { ResponseFormDataContextValue } from "./types";

export const ResponseFormDataContext = createContext<ResponseFormDataContextValue | null>(null);