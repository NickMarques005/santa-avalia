import React from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import styles from "./ResourceToolbar.module.scss";
import { ResourceToolbarProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const ResourceToolbar: React.FC<ResourceToolbarProps> = ({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Buscar...",
  showSearch = true,
  leftControls,
  rightControls,
  bottomControls,
  enableResponsiveControls = true,
  className,
}) => {
  const { isTabletSmallDown } = useResponsive();

  const hasControls = leftControls || rightControls;
  const shouldMoveControls = enableResponsiveControls && isTabletSmallDown;

  return (
    <BaseToolbar className={`${styles.baseToolbar} ${className ?? ""}`}>
      <ToolbarRow spacingContent={!shouldMoveControls} className={styles.row}>
        {(!shouldMoveControls || !enableResponsiveControls) && leftControls && (
          <div className={styles.left}>{leftControls}</div>
        )}

        {showSearch && (
          <div className={styles.searchContainer}>
            <SearchDynamicInputField
              value={searchValue}
              onChange={onSearchChange}
              placeholder={searchPlaceholder}
              variant="outlined"
              inputSize="md"
              showClear
            />
          </div>
        )}

        {(!shouldMoveControls || !enableResponsiveControls) &&
          rightControls && <div className={styles.right}>{rightControls}</div>}
      </ToolbarRow>

      {enableResponsiveControls && shouldMoveControls && hasControls && (
        <ToolbarRow spacingContent className={styles.row}>
          {leftControls && (
            <div className={styles.leftMobile}>{leftControls}</div>
          )}

          {rightControls && (
            <div className={styles.rightMobile}>{rightControls}</div>
          )}
        </ToolbarRow>
      )}

      {bottomControls && (
        <ToolbarRow className={styles.row}>
          <div className={styles.bottomControls}>{bottomControls}</div>
        </ToolbarRow>
      )}
    </BaseToolbar>
  );
};

export default ResourceToolbar;
