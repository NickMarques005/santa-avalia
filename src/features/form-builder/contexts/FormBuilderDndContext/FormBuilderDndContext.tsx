import React from "react";
import { FormBuilderDndContextValue } from "./types";

export const FormBuilderDndContext = React.createContext<FormBuilderDndContextValue>({
  activeItem: null,
  overId: null,
  dropOverlayHeight: null,
  isDraggingAnySection: false,
});