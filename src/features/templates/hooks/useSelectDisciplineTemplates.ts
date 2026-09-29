import { useMemo, useState, useCallback } from "react";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

interface UseSelectDisciplineTemplatesProps {
  templates: TemplateDiscipline[];
  existingNames?: string[];
  onAddTemplates: (templates: TemplateDiscipline[]) => void;
}

export function useSelectDisciplineTemplates({
  templates,
  existingNames = [],
  onAddTemplates,
}: UseSelectDisciplineTemplatesProps) {
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});

  const existingLower = useMemo(
    () => new Set((existingNames || []).map((n) => n?.toLowerCase())),
    [existingNames],
  );

  // alterna seleção de um template
  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((s) => ({ ...s, [id]: !s[id] }));
  }, []);

  // lista de templates atualmente selecionados
  const selectedList = useMemo(
    () => templates.filter((template) => selectedIds[template.id]),
    [templates, selectedIds],
  );

  // adiciona templates selecionados e reseta estado
  const commitSelection = useCallback(() => {
    if (selectedList.length === 0) {
      setSelectionMode(false);
      setSelectedIds({});
      return;
    }
    onAddTemplates(selectedList);
    setSelectionMode(false);
    setSelectedIds({});
  }, [selectedList, onAddTemplates]);

  // alterna modo seleção
  const toggleSelectionMode = useCallback(() => {
    if (selectionMode) {
      setSelectionMode(false);
      setSelectedIds({});
    } else {
      setSelectionMode(true);
    }
  }, [selectionMode]);

  // map de templates desabilitados (já existentes)
  const disabledMap = useMemo(() => {
    return templates.reduce<Record<string, boolean>>((acc, t) => {
      acc[t.id] = existingLower.has(t.name.toLowerCase());
      return acc;
    }, {});
  }, [templates, existingLower]);

  return {
    selectionMode,
    selectedIds,
    toggleSelect,
    selectedList,
    commitSelection,
    toggleSelectionMode,
    disabledMap,
  };
}

export default useSelectDisciplineTemplates;
