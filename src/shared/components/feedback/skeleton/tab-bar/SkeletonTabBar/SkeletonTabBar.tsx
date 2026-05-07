import React from "react";
import styles from "./SkeletonTabBar.module.scss";
import SkeletonBox from "../../box/SkeletonBox";
import SkeletonCircle from "../../circle/SkeletonCircle";

interface SkeletonTabBarProps {
  tabCount?: number;
  tabWidths?: number[];
  activeIndex?: number;
  className?: string;
}

const DEFAULT_WIDTHS = [72, 94, 76, 108];

const SkeletonTabBar: React.FC<SkeletonTabBarProps> = ({
  tabCount = 4,
  tabWidths,
  activeIndex = 0,
  className,
}) => {
  const widths =
    tabWidths ??
    Array.from({ length: tabCount }, (_, i) => DEFAULT_WIDTHS[i] ?? 80);

  return (
    <div className={`${styles.container}${className ? ` ${className}` : ""}`}>
      {Array.from({ length: tabCount }, (_, i) => {
        const isActive = i === activeIndex;
        return (
          <div
            key={i}
            className={`${styles.tab}${isActive ? ` ${styles.active}` : ""}`}
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            {/* Ícone 18px */}
            <SkeletonCircle
              size={18}
              animationDelay={`${i * 0.06}s`}
              style={{ flexShrink: 0 }}
            />
            {/* Label */}
            <SkeletonBox
              width={widths[i]}
              height="13px"
              radius="4px"
              animationDelay={`${0.03 + i * 0.06}s`}
            />
            {/* Underline da tab ativa — replicar o ::after */}
            {isActive && <div className={styles.indicator} />}
          </div>
        );
      })}
    </div>
  );
};

export default SkeletonTabBar;