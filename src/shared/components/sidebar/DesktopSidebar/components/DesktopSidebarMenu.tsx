import { Menu, MenuItem } from "react-pro-sidebar";
import { Location } from "react-router-dom";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { SidebarStructure } from "@shared/types/components/sidebar";
import { UserRole } from "@shared/types/auth/userRole";
import { useNavigationHelpers } from "@/shared/hooks/navigation/helper/useNavigationHelpers";

interface DesktopSidebarMenuProps {
    collapsed: boolean;
    rtl: boolean;
    menuItems: SidebarStructure[];
    desktopLocation: Location<any>;
    userRole?: UserRole;
}

export const DesktopSidebarMenu = ({
    collapsed, rtl, menuItems,
    desktopLocation, userRole }: DesktopSidebarMenuProps) => {

    const desktopNavigation = useNavigationHelpers();

    return (
        <Menu style={{ paddingInline: 10 }}>
            {menuItems.map((menu) => {
                if (!userRole) {
                    return null;
                }

                // Filtra os itens da seção com base no userRole
                const visibleItems = menu.items.filter((item) =>
                    item.allowedRoles?.includes(userRole)
                );

                // Se não houver itens visíveis, não renderiza a seção
                if (visibleItems.length === 0) {
                    return null;
                }

                return (
                    <div key={menu.title} className="menu-section">
                        {/* Só exibe o título da seção se houver itens visíveis */}
                        {!collapsed && <div className="menu-section-title">{menu.title}</div>}
                        {visibleItems.map((item, index) => {
                            const isUnique = visibleItems.length === 1;
                            const isFirst = index === 0 && visibleItems.length !== 1;
                            const isLast = index === visibleItems.length - 1 && visibleItems.length !== 1;
                            const handleItemPositionStyle =
                                isFirst ? "first-item" :
                                    isLast ? "last-item" :
                                        isUnique ? "unique-item" : "";
                            const isActive = decodeURIComponent(desktopLocation.pathname) === item.path;

                            const handleNavigate = () => {
                                item.path && desktopNavigation.navigateWithProgress({
                                    path: item.path,
                                    options: { replace: true }
                                });
                            };

                            return (
                                <MenuItem
                                    key={item.path}
                                    active={isActive}
                                    icon={item.icon && <BaseIcon name={item.icon} color="#fff" size={18} />}
                                    component={item.path && <div style={{
                                        display: 'flex',
                                        width: "100%",
                                        alignItems: "center",
                                        justifyContent: 'center',
                                        height: '100%',
                                        paddingLeft: 0,
                                        paddingRight: 0,
                                    }} onClick={handleNavigate} />}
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
                );
            })}
        </Menu>
    );
};