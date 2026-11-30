import React, { useCallback, useMemo, useState } from "react";
import { EditEventDisciplineDetailContext } from "./EditEventDisciplineDetailContext";
import {
  EditEventDisciplineDetailContextValue,
  EditEventDisciplineDetailProviderProps,
} from "./types";
import { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

export const EditEventDisciplineDetailProvider: React.FC<
  EditEventDisciplineDetailProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [discipline, setDiscipline] = useState<EditDisciplineItem | null>(null);

  const open = useCallback((d: EditDisciplineItem) => {
    setDiscipline(d);
    setIsOpen(true);
  }, []);

  // Só fecha (dispara a animação de saída) — o conteúdo (`discipline`) some
  // depois, via onExited, quando a animação já tiver terminado.
  const close = useCallback(() => setIsOpen(false), []);

  const onExited = useCallback(() => setDiscipline(null), []);

  const value = useMemo<EditEventDisciplineDetailContextValue>(
    () => ({ isOpen, discipline, open, close, onExited }),
    [isOpen, discipline, open, close, onExited],
  );

  return (
    <EditEventDisciplineDetailContext.Provider value={value}>
      {children}
    </EditEventDisciplineDetailContext.Provider>
  );
};

EditEventDisciplineDetailProvider.displayName = "EditEventDisciplineDetailProvider";
