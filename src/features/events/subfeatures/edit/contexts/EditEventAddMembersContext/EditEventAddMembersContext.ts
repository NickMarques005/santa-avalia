import { createContext } from "react";
import { EditEventAddMembersContextValue } from "./types";

export const EditEventAddMembersContext =
  createContext<EditEventAddMembersContextValue | null>(null);
