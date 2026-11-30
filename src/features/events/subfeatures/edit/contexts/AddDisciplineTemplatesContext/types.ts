import React from "react";

export interface AddDisciplineTemplatesContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export interface AddDisciplineTemplatesProviderProps {
  children: React.ReactNode;
}
