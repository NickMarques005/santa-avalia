import { Menu, MenuItem } from "react-pro-sidebar";
import { Link } from "react-router-dom";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { DesktopSidebarMenuKey, SidebarSettingsStructure } from "@shared/types/components/sidebar";

interface DesktopSidebarSettingsMenuProps {
    rtl: boolean;
    collapsed: boolean;
    settingsItems: SidebarSettingsStructure[];
    accountImageUri?: string;
    accountName?: string;
    accountEmail?: string;
    handleOptionClick: (key: DesktopSidebarMenuKey) => void;
}

export const DesktopSidebarSettingsMenu = ({
    rtl,
    collapsed,
    settingsItems,
    accountImageUri,
    accountName,
    accountEmail,
    handleOptionClick
}: DesktopSidebarSettingsMenuProps) => {
    return (
        <Menu style={{ marginBlock: 20, paddingInline: 10 }}>
            {settingsItems.map((settingsMenu, settingsIndex) =>
                settingsMenu.items.map((item, index) => {
                    const isUnique = settingsMenu.items.length === 1;
                    const isFirst = index === 0 && settingsMenu.items.length !== 1;
                    const isLast = index === settingsMenu.items.length - 1 && settingsMenu.items.length !== 1;
                    const handleItemPositionStyle = 
                        isFirst ? "first-item" :
                        isLast ? "last-item" :
                        isUnique ? "unique-item" : "";
                    
                    const menuItemKey = `${settingsIndex}-${index}`;

                    if (item.isAccount) {
                        return (
                            <MenuItem
                                key={menuItemKey}
                                icon={<div className="sidebar-account-img-container">
                                    {accountImageUri ? (
                                        <img src={accountImageUri} alt="Avatar Usuário" />
                                    ) : (
                                        <BaseIcon style={{ borderRadius: "40%" }} name="FaUser" color="#fff" size={20} />
                                    )}
                                </div>}
                                className={`menu-item-custom user-item-container ${handleItemPositionStyle}`}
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
                                            {accountName}
                                        </span>
                                        <span style={{
                                            fontSize: 12,
                                            color: '#ccc',
                                            whiteSpace: 'nowrap',
                                            textOverflow: 'ellipsis',
                                            overflow: 'hidden'
                                        }}>
                                            {accountEmail}
                                        </span>
                                    </div>
                                )}
                            </MenuItem>
                        );
                    }

                    const renderContent = () => {
                        if (item.key) {
                            return (
                                <button
                                    onClick={() => handleOptionClick(item.key!)}
                                    style={{
                                        display: 'flex',
                                        width: "100%",
                                        alignItems: "center",
                                        justifyContent: 'center',
                                        height: '100%',
                                        paddingLeft: 0,
                                        paddingRight: 0,
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        color: 'inherit', // herdando a cor do texto
                                        textAlign: 'left'
                                    }}
                                />
                            );
                        } else {
                            return (
                                <Link
                                    to={item.path!}
                                    style={{
                                        display: 'flex',
                                        width: "100%",
                                        alignItems: "center",
                                        justifyContent: 'center',
                                        height: '100%',
                                        paddingLeft: 0,
                                        paddingRight: 0,
                                        textDecoration: "none",
                                        color: "inherit"
                                    }}
                                />
                            );
                        }
                    };

                    return (
                        <MenuItem
                            key={menuItemKey}
                            icon={<BaseIcon name={item.icon!} color="#fff" size={18} />}
                            component={renderContent()}
                            className={`menu-item-custom ${handleItemPositionStyle}`}
                        >
                            {!collapsed && (
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    width: '100%'
                                }}>
                                    <span>{item.label}</span>
                                    <BaseIcon name={rtl ? "FaChevronLeft" : "FaChevronRight"} color={"#b0adad"} size={14} />
                                </div>
                            )}
                        </MenuItem>
                    );
                })
            )}
        </Menu>
    );
};