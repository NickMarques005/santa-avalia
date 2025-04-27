import { Menu, MenuItem } from "react-pro-sidebar";
import { Link, useLocation } from "react-router-dom";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { SidebarStructure } from "@/types/components/SIdeBarTypes";

interface DesktopSidebarMenuProps {
    collapsed: boolean;
    rtl: boolean;
    menuItems: SidebarStructure[];
}

export const DesktopSidebarMenu = ({ collapsed, rtl, menuItems }: DesktopSidebarMenuProps) => {
    const desktopLocation = useLocation();

    return (
        <Menu style={{ paddingInline: 10 }}>
            {menuItems.map((menu) => (
                <div key={menu.title} className="menu-section">
                    {!collapsed && <div className="menu-section-title">{menu.title}</div>}
                    {menu.items.map((item, index) => {
                        const isUnique = menu.items.length == 1;
                        const isFirst = index === 0 && menu.items.length != 1;
                        const isLast = index === menu.items.length - 1 && menu.items.length != 1;
                        const handleItemPositionStyle = 
                                            isFirst ? "first-item" :
                                            isLast ? "last-item" :
                                            isUnique ? "unique-item" : "";
                        const isActive = decodeURIComponent(desktopLocation.pathname) === item.path;

                        return (
                            <MenuItem
                                    key={item.path}
                                    active={isActive}
                                    icon={item.icon && <BaseIcon name={item.icon} color="#fff" size={18} />}
                                    component={item.path && <Link style={{
                                        display: 'flex',
                                        width: "100%",
                                        alignItems: "center",
                                        justifyContent: 'center',
                                        height: '100%',
                                        paddingLeft: 0,
                                        paddingRight: 0
                                    }} to={item.path} />}
                                    className={`menu-item-custom ${handleItemPositionStyle}`}
                                >
                                    {!collapsed && <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        width: '100%'
                                    }}>
                                        <span>{item.label}</span>
                                        <BaseIcon name={rtl ? "FaChevronLeft" : "FaChevronRight"} color={isActive ? "#fff" : "#b0adad"} size={14} />
                                    </div>}
                                </MenuItem>
                        );
                    })}
                </div>
            ))}
        </Menu>
    );
};