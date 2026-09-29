import { createContext } from "react";
import { TaskDetailsContextValue } from "./types";

export const TaskDetailsContext = createContext<TaskDetailsContextValue | null>(null);
