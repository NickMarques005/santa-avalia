import { forwardRef } from "react";
import { MenuItem } from "react-pro-sidebar";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "../DesktopSidebarSettingsMenu.module.scss";

interface Props {
  collapsed: boolean;
  imageUri?: string;
  name?: string;
  email?: string;
  className: string;
  onClick?: () => void;
  isToggleOpen: boolean;
}

const UserAccountItem = forwardRef<HTMLDivElement, Props>(({
  collapsed,
  imageUri,
  name,
  email,
  className,
  onClick
}, ref) => {

  return (
    <div ref={ref}>
      <MenuItem
        icon={
          <div className={styles.sidebarAccountImgContainer}>
            {imageUri ? (
              <img src={imageUri} alt="Avatar Usuário" />
            ) : (
              <BaseIcon style={{ borderRadius: "40%" }} name="FaUser" color="#fff" size={20} />
            )}
          </div>
        }
        className={className}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          paddingInline: collapsed ? 0 : "5px 10px",
          paddingBlock: "5px 10px"
        }}
        component={<div ref={ref} onClick={onClick} />}
      >
        {!collapsed && (
          <div style={{
            display: 'flex',
            gap: "0.5rem",
            justifyContent: 'space-between',
            marginLeft: "5px"
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              width: '100%'
            }}>
              <span style={{
                fontWeight: 600,
                fontSize: 13,
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden'
              }}>
                {name || ""}
              </span>
              <span style={{
                fontSize: 12,
                color: '#ccc',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden'
              }}>
                {email || ""}
              </span>
            </div>
            <BaseIcon name="FaEllipsisVertical" color="#fff" size={20} />
          </div>
        )}
      </MenuItem>
    </div>
  );
});

export default UserAccountItem;
