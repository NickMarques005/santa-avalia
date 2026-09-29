import { createContext } from "react";
import { ResourceBreadcrumbLabelsContextValue } from "./types";

export const ResourceBreadcrumbLabelsContext =
  createContext<ResourceBreadcrumbLabelsContextValue | undefined>(undefined);
