import { forwardRef } from "react";
import { MenuItem } from "react-pro-sidebar";
import styles from "./UserAccountItem.module.scss";
import { UserAccountItemProps } from "./types";
import { FaRegUser, FaUser } from "react-icons/fa";

const UserAccountItem = forwardRef<HTMLDivElement, UserAccountItemProps>(
  (
    {
      collapsed = true,
      imageUri,
      name,
      email,
      className,
      onClick,
      isActive = false,
      badge,
      variant = "default",
    },
    ref,
  ) => {
    const UserIcon = isActive ? FaUser : FaRegUser;

    const avatarNode = imageUri ? (
      <div className={`${styles.avatarWrapper} ${styles[variant]}`}>
        <img src={imageUri} alt={name ?? "Avatar usuário"} />
      </div>
    ) : (
      <div className={`${styles.avatarWrapper} ${styles[variant]}`}>
        <UserIcon
          color={"#fff"}
          size={18}
        />
      </div>
    );

    return (
      <div
        ref={ref}
        style={{ display: "flex", width: "100%", justifyContent: "center" }}
      >
        <MenuItem
          icon={
            <div className={styles.iconArea}>
              {avatarNode}
              {badge && <div className={styles.badgeArea}>{badge}</div>}
            </div>
          }
          className={`${styles.menuItem} ${className ?? ""}`}
          component={<div onClick={onClick} />}
          onClick={onClick}
          title={name ?? "Conta"}
        >
          {!collapsed && (
            <div className={styles.infoArea}>
              <div className={styles.name}>{name ?? ""}</div>
              <div className={styles.email}>{email ?? ""}</div>
            </div>
          )}
        </MenuItem>
      </div>
    );
  },
);

export default UserAccountItem;