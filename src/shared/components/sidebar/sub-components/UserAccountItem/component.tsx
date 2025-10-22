import { forwardRef } from "react";
import { MenuItem } from "react-pro-sidebar";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./UserAccountItem.module.scss";
import { UserAccountItemProps } from "./types";

const UserAccountItem = forwardRef<HTMLDivElement, UserAccountItemProps>(({
  collapsed = true,
  imageUri,
  name,
  email,
  className,
  onClick,
  isActive = false,
  badge,
}, ref) => {

  const avatarNode = imageUri ? (
    <div className={styles.avatarWrapper}>
      <img src={imageUri} alt={name ?? "Avatar usuário"} />
    </div>
  ) : (
    <div className={styles.avatarWrapper}>
      <BaseIcon name="FaUser" color={isActive ? "#fff" : "rgba(250,250,250,0.6)"} size={18} />
    </div>
  );

  return (
    <div ref={ref} style={{ display: "flex", width: "100%", justifyContent: "center" }}>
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
});

export default UserAccountItem;
