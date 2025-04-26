import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Link, useLocation } from "react-router-dom";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import CircleLogoApp from "@/shared-components/logo/CircleLogoApp";
import { SidebarMenuItem, SidebarStructure } from "@/types/components/SIdeBarTypes";
import "./styles.css";

interface DesktopSidebarProps {
    rtl: boolean;
    collapsed: boolean;
    desktopLocation: ReturnType<typeof useLocation>;
    handleToggleSidebarCollapse: () => void;
    handleToggleSidebarRtl: () => void;
    menuItems: SidebarStructure[];
    accountImageUri?: string;
}

const DesktopSidebar = ({
    collapsed,
    rtl,
    handleToggleSidebarCollapse,
    handleToggleSidebarRtl,
    menuItems,
    desktopLocation,
    accountImageUri
}: DesktopSidebarProps) => {

    return (
        <Sidebar
            collapsed={collapsed}
            rtl={rtl}
            backgroundColor="transparent"
            className="desktop-sidebar"
        >
            <div className="sidebar-header">
                <div
                    className="sidebar-header-toggle-container"
                    style={{
                        justifyContent: collapsed ? "center" : "space-between"
                    }}
                >
                    {
                        !collapsed &&
                        <button className={"sidebar-toggle"} onClick={() => handleToggleSidebarRtl()}>
                            <BaseIcon name="FaRetweet" color="#fff" size={24} />
                        </button>
                    }
                    <button className={"sidebar-toggle"} onClick={() => handleToggleSidebarCollapse()}>
                        <BaseIcon name={collapsed ? "FaBars" : "FaXmark"} color="#fff" size={24} />
                    </button>
                </div>
                <CircleLogoApp showLabel={!collapsed} />
            </div>
            <div className={"sidebar-divider"} />
            <Menu style={{
                paddingInline: 10
            }}>
                {menuItems.map((menu: SidebarStructure) => (
                    <div key={menu.title} className="menu-section">
                        {!collapsed && (
                            <div className="menu-section-title">
                                {menu.title}
                            </div>
                        )}
                        {menu.items.map((item: SidebarMenuItem, index: number) => {
                            const isFirst = index === 0;
                            const isLast = index === menu.items.length - 1;
                            const isActive = desktopLocation.pathname === item.path;
                            console.log(isActive);
                            console.log(desktopLocation.pathname)
                            return (
                                <MenuItem
                                    key={item.path}
                                    active={isActive}
                                    icon={<BaseIcon name={item.icon} color="#fff" size={18} />}
                                    component={<Link style={{
                                        display: 'flex',
                                        width: "100%",
                                        alignItems: "center",
                                        justifyContent: 'center',
                                        height: '100%',
                                        paddingLeft: 0,
                                        paddingRight: 0
                                    }} to={item.path} />}
                                    className={`menu-item-custom ${isFirst ? 'first-item' : ''} ${isLast ? 'last-item' : ''}`}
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
            <div className={"sidebar-divider"} />
            <Menu style={{
                marginBlock: 20,
                paddingInline: 10
            }}>
                <MenuItem
                    icon={<BaseIcon name={"FaGear"} color={"#fff"} size={18} />}
                    className={"menu-item-custom settings-item-container"}
                    component={
                        <Link
                            style={{
                                display: 'flex',
                                width: "100%",
                                alignItems: "center",
                                justifyContent: 'center',
                                height: '100%',
                                paddingLeft: 0,
                                paddingRight: 0
                            }}
                            to="/configuracoes" />
                    }
                >
                    {!collapsed && <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '100%',
                    }}>
                        <span>Configurações</span>
                        <BaseIcon name={rtl ? "FaChevronLeft" : "FaChevronRight"} color="#b0adad" size={14} />
                    </div>}
                </MenuItem>

                <MenuItem
                    icon={<div className={"sidebar-account-img-container"}>
                        {accountImageUri ? (
                            <img
                                src={accountImageUri}
                                alt="Avatar Usuário"
                            />
                        ) : (
                            <BaseIcon
                                style={{
                                    borderRadius: "40%"
                                }}
                                name="FaUser"
                                color="#fff"
                                size={20} />
                        )}
                    </div>}
                    className="menu-item-custom user-item-container"
                    style={{
                        height: "auto",
                        padding: collapsed ? "8px 8px" : "15px 8px",
                        display: "flex",
                        gap: 5
                    }}
                >

                    {!collapsed && (
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            overflow: 'hidden',
                            maxWidth: 125
                        }}>
                            <span style={{
                                fontWeight: 600,
                                fontSize: 13,
                                whiteSpace: 'nowrap',
                                textOverflow: 'ellipsis',
                                overflow: 'hidden'
                            }}>
                                {"João Silva"}
                            </span>
                            <span style={{
                                fontSize: 12,
                                color: '#ccc',
                                whiteSpace: 'nowrap',
                                textOverflow: 'ellipsis',
                                overflow: 'hidden'
                            }}>
                                {"joao@email.com"}
                            </span>
                        </div>
                    )}
                </MenuItem>
            </Menu>
        </Sidebar>
    );
};

export default DesktopSidebar;