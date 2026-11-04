import { useMemo } from "react";
import clsx from "clsx";
import { LuCheck } from "react-icons/lu";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import styles from "./FilterSheet.module.scss";

// valor interno da opção "todas": clicar de novo na selecionada não desmarca, então a limpeza vira uma opção
const ALL = "__all__";

interface FilterSheetSelectProps<T extends string> {
  // mesmas opções do SelectDropdown — o sheet é só a versão mobile do mesmo filtro
  options: SelectDropdownOption<T>[];
  selected: T | undefined;
  onChange: (value: T | undefined) => void;
  // define a opção que limpa o filtro (ex: "Todas as sessões"); omitir quando o próprio conjunto já tem "todos"
  allLabel?: string;
}

function FilterSheetSelect<T extends string>({
  options,
  selected,
  onChange,
  allLabel,
}: FilterSheetSelectProps<T>) {
  const items = useMemo<SelectDropdownOption<string>[]>(
    () => (allLabel ? [{ value: ALL, label: allLabel }, ...options] : options),
    [options, allLabel],
  );
  const current = selected ?? (allLabel ? ALL : undefined);

  return (
    <div className={styles.options} role="radiogroup">
      {items.map(({ value, label, icon: Icon }) => {
        const isSelected = value === current;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            className={clsx(styles.option, isSelected && styles.optionSelected)}
            onClick={() => onChange(value === ALL ? undefined : (value as T))}
          >
            <span className={styles.checkbox} aria-hidden="true">
              {isSelected && <LuCheck size={14} strokeWidth={3} />}
            </span>
            {Icon && <Icon size={16} aria-hidden="true" />}
            <span className={styles.optionLabel}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default FilterSheetSelect;
