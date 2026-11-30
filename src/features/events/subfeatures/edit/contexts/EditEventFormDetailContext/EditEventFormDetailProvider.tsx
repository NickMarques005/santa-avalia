import React, { useCallback, useMemo, useState } from "react";
import { EditEventFormDetailContext } from "./EditEventFormDetailContext";
import {
  EditEventFormDetailContextValue,
  EditEventFormDetailProviderProps,
} from "./types";
import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export const EditEventFormDetailProvider: React.FC<
  EditEventFormDetailProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<EditFormItem | null>(null);

  const open = useCallback((f: EditFormItem) => {
    setForm(f);
    setIsOpen(true);
  }, []);

  // Só fecha (dispara a animação de saída) — o conteúdo (`form`) some
  // depois, via onExited, quando a animação já tiver terminado.
  const close = useCallback(() => setIsOpen(false), []);

  const onExited = useCallback(() => setForm(null), []);

  const value = useMemo<EditEventFormDetailContextValue>(
    () => ({ isOpen, form, open, close, onExited }),
    [isOpen, form, open, close, onExited],
  );

  return (
    <EditEventFormDetailContext.Provider value={value}>
      {children}
    </EditEventFormDetailContext.Provider>
  );
};

EditEventFormDetailProvider.displayName = "EditEventFormDetailProvider";
