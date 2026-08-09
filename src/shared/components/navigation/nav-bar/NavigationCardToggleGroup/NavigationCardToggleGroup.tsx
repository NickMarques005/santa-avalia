import NavigationCardToggle from "./components/NavigationCardToggle";
import styles from "./NavigationCardToggleGroup.module.scss";
import { NavigationCardToggleGroupProps } from "./types";

function NavigationCardToggleGroup<T extends string>({
  options,
  activeTab,
  onNavigate,
  className,
  theme = "light",
  ariaLabel = "Navegação",
}: NavigationCardToggleGroupProps<T>) {
  return (
    <div
      className={`${styles.group} ${className ?? ""}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      {options.map((option) => (
        <NavigationCardToggle
          key={option.value}
          option={option}
          isActive={option.value === activeTab}
          onClick={() => onNavigate(option.value)}
          theme={theme}
        />
      ))}
    </div>
  );
}

export default NavigationCardToggleGroup;
