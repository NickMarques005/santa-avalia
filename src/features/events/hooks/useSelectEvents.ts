import { useCallback, useMemo, useState } from "react";
import { EventCompactItem } from "@/features/events/types/event-compact-item.types";

interface UseSelectEventsProps {
  events: EventCompactItem[];
  onCommit: (eventIds: string[]) => void;
}

// Mesmo formato de useSelectDisciplineTemplates, mas sem selectionMode
// separado — nesse picker (AddTemplateToEventsFloatingPanel) selecionar É a
// única finalidade da tela, não um modo opcional dentro de outra coisa.
export function useSelectEvents({ events, onCommit }: UseSelectEventsProps) {
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((s) => ({ ...s, [id]: !s[id] }));
  }, []);

  const selectedList = useMemo(
    () => events.filter((event) => selectedIds[event.id]),
    [events, selectedIds],
  );

  const clearSelection = useCallback(() => setSelectedIds({}), []);

  const commitSelection = useCallback(() => {
    if (selectedList.length === 0) return;
    onCommit(selectedList.map((event) => event.id));
  }, [selectedList, onCommit]);

  return {
    selectedIds,
    toggleSelect,
    selectedList,
    clearSelection,
    commitSelection,
  };
}

export default useSelectEvents;
