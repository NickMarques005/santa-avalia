import { forwardRef } from "react";
import { MenuItem } from "react-pro-sidebar";
import styles from "../DesktopSidebarSettingsMenu.module.scss";
import { FaEllipsisVertical, FaUser } from "react-icons/fa6";

interface Props {
  collapsed: boolean;
  imageUri?: string;
  name?: string;
  email?: string;
  className: string;
  onClick?: () => void;
  isToggleOpen: boolean;
}

const UserAccountItem = forwardRef<HTMLDivElement, Props>(
  ({ collapsed, imageUri, name, email, className, onClick }, ref) => {
    return (
      <div ref={ref}>
        <MenuItem
          style={{
            paddingLeft: "10px",
            paddingRight: "10px",
          }}
          icon={
            <div className={styles.sidebarAccountImgContainer}>
              {imageUri ? (
                <img src={imageUri} alt="Avatar Usuário" />
              ) : (
                <FaUser color="#fff" size={20} />
              )}
            </div>
          }
          className={`${className} ${styles.menuItem} ${
            collapsed ? styles.menuItemCollapsed : styles.menuItemExpanded
          }`}
          component={<div ref={ref} onClick={onClick} />}
        >
          {!collapsed && (
            <div className={styles.accountInfo}>
              <div className={styles.accountText}>
                <span className={styles.accountName}>{name ?? ""}</span>
                <span className={styles.accountEmail}>{email ?? ""}</span>
              </div>
              <FaEllipsisVertical color="#fff" size={20} />
            </div>
          )}
        </MenuItem>
      </div>
    );
  },
);

export default UserAccountItem;
