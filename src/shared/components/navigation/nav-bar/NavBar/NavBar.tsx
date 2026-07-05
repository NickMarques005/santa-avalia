import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./NavBar.module.scss";
import { NavBarProps } from "./types";
import HorizontalScrollSlider from "../../../media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const NavBar = <T extends string>({
  options,
  activeValue,
  onNavigate,
  variant = "default",
  layout = "horizontal",
  className,
  useRelativePaths = false,
  gridMinColumns = 200,
}: NavBarProps<T>) => {
  const navigate = useNavigate();
  const { isTabletSmallDown } = useResponsive();
  const handleClick = (value: T, path: string) => {
    if (onNavigate) {
      onNavigate(value, path);
    } else {
      // Se useRelativePaths for true, navega relativamente
      // Caso contrário, navega absolutamente
      navigate(path, {
        relative: useRelativePaths ? "path" : undefined,
      });
    }
  };
  const renderNavItems = () => {
    return options.map((option) => {
      const isActive = option.value === activeValue;
      return (
        <button
          key={option.value}
          onClick={() => handleClick(option.value, option.path)}
          className={`${styles.navItem} ${isActive ? styles.active : ""}`}
          type="button"
        >
          {option.icon && option.icon && (
            <option.icon
              size={20}
              className={styles.navIcon}
              color="currentColor"
            />
          )}
          <span className={styles.navLabel}>{option.label}</span>
        </button>
      );
    });
  };

  const shouldUseScroll =
    layout === "horizontal" || (isTabletSmallDown && layout !== "grid");
  return (
    <nav
      className={`${styles.navBar} ${styles[variant]} ${styles[layout]} ${className || ""}`}
      style={
        layout === "grid"
          ? ({
              "--grid-min-columns": `${gridMinColumns}px`,
            } as React.CSSProperties)
          : undefined
      }
    >
      <div className={styles.navContent}>
        {shouldUseScroll ? (
          <HorizontalScrollSlider>{renderNavItems()}</HorizontalScrollSlider>
        ) : (
          renderNavItems()
        )}
      </div>
    </nav>
  );
};

export default NavBar;
