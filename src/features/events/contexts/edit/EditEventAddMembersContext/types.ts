import React from "react";

export interface EditEventAddMembersContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export interface EditEventAddMembersProviderProps {
  children: React.ReactNode;
}
