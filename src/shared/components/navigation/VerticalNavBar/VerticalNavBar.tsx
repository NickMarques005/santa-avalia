import { useNavigate } from "react-router-dom";
import styles from "./VerticalNavBar.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { VerticalNavBarProps } from "./types";

const VerticalNavBar = <T extends string>({
  options,
  activeValue,
  onNavigate,
  variant = "default",
  className,
  useRelativePaths = false,
}: VerticalNavBarProps<T>) => {
  const navigate = useNavigate();

  const handleClick = (value: T, path: string) => {
    if (onNavigate) {
      onNavigate(value, path);
    } else {
      // Se useRelativePaths for true, navega relativamente
      // Caso contrário, navega absolutamente
      navigate(path, { relative: useRelativePaths ? "path" : undefined });
    }
  };

  return (
    <nav className={`${styles.navBar} ${styles[variant]} ${className || ""}`}>
      <div className={styles.navContent}>
        {options.map((option) => {
          const isActive = option.value === activeValue;

          return (
            <button
              key={option.value}
              onClick={() => handleClick(option.value, option.path)}
              className={`${styles.navItem} ${isActive ? styles.active : ""}`}
              type="button"
            >
              {option.iconName && (
                <BaseIcon
                  name={option.iconName}
                  size={20}
                  className={styles.navIcon}
                  color={"currentColor"}
                />
              )}
              <span className={styles.navLabel}>{option.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default VerticalNavBar;