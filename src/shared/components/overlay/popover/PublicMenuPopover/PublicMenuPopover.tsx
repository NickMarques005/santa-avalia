import React from "react";
import { NavLink } from "react-router-dom";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import styles from "./PublicMenuPopover.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { PublicMenuPopoverProps } from "./types";
import publicMenuOptions from "@/shared/constants/options/menu/app/PublicPopoverMenu.options";
import IconWrapper from "../../../primitives/icon/IconWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";

const PublicMenuPopover: React.FC<PublicMenuPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  items = publicMenuOptions,
  userRole,
  onOptionClick,
  style,
  placement = "bottom-end",
}) => {
  const { user } = useUser();
  const effectiveRole = userRole ?? user?.role ?? null;

  const visibleItems = items.filter((it) =>
    it.allowedRoles ? it.allowedRoles.includes(effectiveRole as string) : true,
  );

  return (
    <BasePopover
      triggerRef={triggerRef}
      isOpen={isOpen}
      onClose={onClose}
      style={style}
      className={styles.popoverContainer}
      placement={placement}
    >
      <div className={styles.popoverCard} role="menu" aria-label="Menu público">
        <nav className={styles.optionList} role="none">
          {visibleItems.map((opt, index) => (
            <React.Fragment key={opt.key}>
              {index !== 0 && <BaseDivider margin="0.5rem 0" />}
              <NavLink
                to={opt.path ?? "#"}
                className={styles.option}
                onClick={() => {
                  onOptionClick?.(opt.key);
                  onClose();
                }}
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
    </BasePopover>
  );
};

export default PublicMenuPopover;
