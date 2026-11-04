import { useMemo, useState, useCallback, useRef } from "react";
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

  // Ref estável para onChange — evita que mudança de referência da função
  // no pai cause re-execuções desnecessárias nos callbacks abaixo
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const filteredOptions = useMemo(() => {
    // Busca remota (`onSearch`): `options` já vem filtrada pela origem (ex.: sem distinção de acento). Filtrar de
    // novo aqui esconderia "Ciências" para quem digitou "ciencias".
    if (onSearch) return options;
    const term = searchTerm.toLowerCase();
    return options.filter((opt) =>
      opt.label.toLowerCase().includes(term)
    );
  }, [searchTerm, options, onSearch]);

  const toggleOption = useCallback((value: string) => {
    setSelected((prev) => {
      let next: string[];
      if (allowMultiple) {
        next = prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value];
      } else {
        next = [value];
        setIsOpen(false);
      }
      // Chama onChange diretamente na mutação — sem useEffect
      onChangeRef.current?.(next);
      return next;
    });
  }, [allowMultiple]);

  const reset = useCallback(() => {
    setSelected([]);
    // Notifica com array vazio imediatamente
    onChangeRef.current?.([]);
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelected((prev) => {
      const filteredValues = filteredOptions.map((opt) => opt.value);
      const allSelected = filteredValues.every((val) => prev.includes(val));
      const next = allSelected
        ? prev.filter((val) => !filteredValues.includes(val))
        : Array.from(new Set([...prev, ...filteredValues]));
      onChangeRef.current?.(next);
      return next;
    });
  }, [filteredOptions]);

  const isAllSelected = useMemo(() => {
    const filteredValues = filteredOptions.map((opt) => opt.value);
    return (
      filteredValues.length > 0 &&
      filteredValues.every((val) => selected.includes(val))
    );
  }, [filteredOptions, selected]);

  const handleSetSearchTerm = useCallback((term: string) => {
    setSearchTerm(term);
    onSearch?.(term);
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