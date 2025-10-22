import { useEffect, useMemo, useState, useCallback } from "react";
import { ComboBoxOption } from "@/shared/types/components/dropdown.types";

interface UseComboBoxHandlerParams {
  options: ComboBoxOption[];
  onSearch?: (term: string) => void;
  initialSelected?: string[];
  allowMultiple?: boolean;
  onChange?: (selected: string[]) => void;
}

export const useComboBoxHandler = ({
  options,
  onSearch,
  initialSelected = [],
  allowMultiple = true,
  onChange,
}: UseComboBoxHandlerParams) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selected, setSelected] = useState<string[]>(initialSelected);

  // Notifica mudanças nos selecionados
  useEffect(() => {
    onChange?.(selected);
  }, [selected, onChange]);

  // Filtro local baseado no termo de busca
  const filteredOptions = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return options.filter((opt) =>
      opt.label.toLowerCase().includes(term)
    );
  }, [searchTerm, options]);

  // Toggle de opção selecionada
  const toggleOption = useCallback((value: string) => {
    setSelected((prev) => {
      if (allowMultiple) {
        return prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value];
      } else {
        setIsOpen(false);
        return [value];
      }
    });
  }, [allowMultiple]);

  // Reset de seleção
  const reset = useCallback(() => {
    setSelected([]);
  }, []);

  // Alterna seleção de todos os itens filtrados
  const toggleSelectAll = useCallback(() => {
    setSelected((prev) => {
      const filteredValues = filteredOptions.map((opt) => opt.value);
      const allSelected = filteredValues.every((val) => prev.includes(val));

      return allSelected
        ? prev.filter((val) => !filteredValues.includes(val))
        : Array.from(new Set([...prev, ...filteredValues]));
    });
  }, [filteredOptions]);

  // Verifica se todos os filtrados estão selecionados
  const isAllSelected = useMemo(() => {
    const filteredValues = filteredOptions.map((opt) => opt.value);
    return (
      filteredValues.length > 0 &&
      filteredValues.every((val) => selected.includes(val))
    );
  }, [filteredOptions, selected]);

  // Atualiza termo de busca e chama callback opcional
  const handleSetSearchTerm = useCallback((term: string) => {
    setSearchTerm(term);
    if (onSearch) onSearch(term);
  }, [onSearch]);

  return {
    isOpen,
    setIsOpen,
    searchTerm,
    setSearchTerm: handleSetSearchTerm,
    selected,
    toggleOption,
    reset,
    toggleSelectAll,
    filteredOptions,
    isAllSelected,
  };
};