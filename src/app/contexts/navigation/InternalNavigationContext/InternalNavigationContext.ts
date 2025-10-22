import React from "react";
import type { InternalNavigationApi } from "./types";

export const InternalNavigationContext = React.createContext<
  InternalNavigationApi<any, any> | undefined
>(undefined);