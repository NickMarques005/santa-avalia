import { createContext } from "react";
import { ModalManagerContextType } from "./types";

export const ModalManagerContext = createContext<ModalManagerContextType | null>(null);