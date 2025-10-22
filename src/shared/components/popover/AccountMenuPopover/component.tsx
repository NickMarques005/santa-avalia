import React, { KeyboardEvent } from "react";
import BasePopover from "../BasePopover";
import { AccountMenuPopoverProps } from "./types";
import styles from "./AccountMenuPopover.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { accountPopoverOptions } from "@/shared/constants/options/menu/account/AccountPopoverMenu.options";
import { useAccountPopoverOptionsHandler } from "@/shared/hooks/options/useAccountPopoverOptionHandler";

const AccountMenuPopover: React.FC<AccountMenuPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  avatarUri,
  name,
  email,
  userRole,
  style,
  placement = "bottom-end",
}) => {
  const { handlePopoverOptionClick } = useAccountPopoverOptionsHandler({ onPopoverClose: onClose });

  const handleClick = (key: string) => {
    handlePopoverOptionClick(key);
    // handler deve fechar via onPopoverClose, mas garantimos o fallback
    try {
      onClose?.();
    } catch {
      /* ignore */
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, key: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick(key);
    }
  };

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      className={styles.popoverContainer}
      style={style}
      placement={placement}
    >
      <div className={styles.header}>

        <div className={styles.info}>
          <span className={styles.name}>{name || "Usuário"}</span>
          <span className={styles.email}>{email || "email@dominio.com"}</span>
        </div>

        <div className={styles.iconContainer}>
          {avatarUri ? (
            <img src={avatarUri} alt="Avatar" className={styles.avatar} />
          ) : (
            <BaseIcon name="FaUser" color="#d32f2f" size={20} style={{ borderRadius: "40%" }} />
          )}
        </div>
      </div>

      <div className={styles.content}>
        {userRole && (
          <>
            <div className={styles.roleSection}>
              <span className={styles.roleLabel}>Cargo Atual</span>
              <div className={`${styles.roleTag} ${styles[userRole]}`}>
                {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
              </div>
            </div>
          </>
        )}

        <div className={styles.optionsGroup}>
          {accountPopoverOptions.map(({ key, name: label, icon }, idx) => (
            <button
              key={key}
              type="button"
              className={styles.option}
              onClick={(e) => {
                e.stopPropagation();
                handleClick(key);
              }}
              onKeyDown={(e) => handleKeyDown(e, key)}
              role="menuitem"
              tabIndex={0}
              aria-label={label}
              data-first={idx === 0 ? "true" : undefined}
            >
              <div className={styles.optionIcon}>
                <BaseIcon name={icon} size={18} color={"#333"} />
              </div>

              <div className={styles.optionLabel}>{label}</div>
            </button>
          ))}
        </div>
      </div>
    </BasePopover>
  );
};

export default AccountMenuPopover;