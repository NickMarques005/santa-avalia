import React from "react";

export interface CreatePersonalTaskContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export interface CreatePersonalTaskProviderProps {
  children: React.ReactNode;
}
