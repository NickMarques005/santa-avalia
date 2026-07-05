import { createContext } from "react";
import { DEFAULT_DROPDOWN_Z_INDEX, DropdownLayerContextValue } from "./types";

export const DropdownLayerContext = createContext<DropdownLayerContextValue>({
  zIndex: DEFAULT_DROPDOWN_Z_INDEX,
});