import { createContext } from "react";
import { EditEventSettingsContextValue } from "./types";

export const EditEventSettingsContext = createContext<EditEventSettingsContextValue | null>(null);
