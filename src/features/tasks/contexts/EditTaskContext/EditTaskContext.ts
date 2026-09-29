import { createContext } from "react";
import { EditTaskContextValue } from "./types";

export const EditTaskContext = createContext<EditTaskContextValue | null>(null);
