import React from "react";
import clsx from "clsx";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import styles from "./ToolboxSidebarMenu.module.scss";
import { BUILDER_TOOLBOX_CATEGORIES } from "@/features/form-builder/constants/toolbox.categories.options";
import { BUILDER_TOOLBOX_FIELD_TOOLS } from "@/features/form-builder/constants/toolbox.field-tools.options";
import ToolboxItem from "../../../ToolboxItem";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
interface ToolboxSidebarMenuProps {
  collapsed: boolean;
}
const ToolboxSidebarMenu: React.FC<ToolboxSidebarMenuProps> = ({
  collapsed,
}) => {
  return (
    <div className={styles.menu}>
      {BUILDER_TOOLBOX_CATEGORIES.map((category) => {
        const items = BUILDER_TOOLBOX_FIELD_TOOLS.filter(
          (t) => t.category === category.id,
        );
        if (items.length === 0) return null;
        return (
          <div
            key={category.id}
            className={clsx(styles.category, collapsed && styles.collapsed)}
          >
            {collapsed ? (
              <>
                <MuiTooltip
                  title={category.label}
                  placement="right"
                  arrow
                  enterDelay={300}
                  leaveDelay={80}
                >
                  <div className={styles.categoryIconWrapper}>
                    {category.icon && category.icon && (
                      <category.icon size={20} color={"currentColor"} />
                    )}
                  </div>
                </MuiTooltip>
                <BaseDivider margin={"0 0 0.75rem 0"} />
              </>
            ) : (
              <div className={styles.categoryHeader}>
                {category.icon && (
                  <div className={styles.categoryIcon}>
                    {category.icon && (
                      <category.icon size={16} color={"currentColor"} />
                    )}
                  </div>
                )}
                <span className={styles.categoryLabel}>{category.label}</span>
              </div>
            )}

            <div className={styles.items}>
              {items.map((item) => (
                <ToolboxItem
                  key={item.type}
                  type={item.type}
                  label={item.label}
                  description={item.description}
                  icon={item.icon}
                  collapsed={collapsed}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default ToolboxSidebarMenu;
