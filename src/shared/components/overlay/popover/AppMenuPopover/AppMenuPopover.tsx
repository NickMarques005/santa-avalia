import React from "react";
import { NavLink } from "react-router-dom";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import styles from "./AppMenuPopover.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { AppMenuPopoverProps } from "./types";
import appMenuOptionSections from "@/shared/constants/options/menu/app/AppPopoverMenu.options";
import { AppMenuOption } from "@/shared/types/ui/menu/app-popover-menu.types";
import IconWrapper from "../../../primitives/icon/IconWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";

const AppMenuPopover: React.FC<AppMenuPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  sections = appMenuOptionSections,
  userRole,
  isAdminArea = false,
  onOptionClick,
  style,
  placement = "bottom-end",
}) => {
  const { user } = useUser();
  const effectiveRole = userRole ?? user?.role ?? null;

  const handleSelect = (opt: AppMenuOption) => {
    onOptionClick?.(opt.key);
    onClose();
  };

  return (
    <BasePopover
      triggerRef={triggerRef}
      className={styles.popoverContainer}
      isOpen={isOpen}
      onClose={onClose}
      style={style}
      placement={placement}
    >
      <div
        className={styles.popoverCard}
        role="menu"
        aria-label="Menu do aplicativo"
      >
        {sections.map((section) => {
          const visibleItems = section.items.filter(
            (it) =>
              (!it.adminAreaOnly || isAdminArea) &&
              (!it.allowedRoles ||
                it.allowedRoles.includes(effectiveRole as string)),
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={section.id} className={styles.section} role="none">
              {section.title && (
                <div className={styles.sectionTitle}>{section.title}</div>
              )}

              <nav className={styles.optionList} role="none">
                {visibleItems.map((opt, index) => (
                  <React.Fragment key={opt.key}>
                    {index !== 0 && <BaseDivider margin="0.25rem 0" />}
                    <NavLink
                      to={opt.path ?? "#"}
                      className={styles.option}
                      onClick={() => handleSelect(opt)}
                      role="menuitem"
                      aria-label={opt.label}
                      title={opt.description ?? opt.label}
                      {...(opt.external
                        ? {
                            target: opt.target ?? "_blank",
                            rel: "noopener noreferrer",
                          }
                        : {})}
                    >
                      <div className={styles.optionIcon}>
                        {opt.icon && (
                          <IconWrapper
                            item={opt}
                            isActive={false}
                            size={18}
                            color="rgb(51, 51, 51)"
                            activeColor="#111"
                          />
                        )}
                      </div>
                      <div className={styles.optionText}>
                        <span className={styles.optionLabel}>{opt.label}</span>
                        {opt.description && (
                          <span className={styles.optionDescription}>
                            {opt.description}
                          </span>
                        )}
                      </div>
                    </NavLink>
                  </React.Fragment>
                ))}
              </nav>
            </div>
          );
        })}
      </div>
    </BasePopover>
  );
};

export default AppMenuPopover;
