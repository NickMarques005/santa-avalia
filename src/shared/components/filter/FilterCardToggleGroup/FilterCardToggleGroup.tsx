import FilterCardToggle from "./components/FilterCardToggle";
import styles from "./FilterCardToggleGroup.module.scss";
import { FilterCardToggleGroupProps } from "./types";

function FilterCardToggleGroup<T extends string>({
  options,
  selected,
  onChange,
  counts,
  className,
  theme = "light",
}: FilterCardToggleGroupProps<T>) {
  return (
    <div
      className={`${styles.group} ${className ?? ""}`}
      role="tablist"
      aria-label="Filtro"
    >
      {options.map((option) => (
        <FilterCardToggle
          key={option.value}
          option={option}
          isActive={option.value === selected}
          count={counts?.[option.value]}
          onClick={() => onChange(option.value)}
          theme={theme}
        />
      ))}
    </div>
  );
}

export default FilterCardToggleGroup;
