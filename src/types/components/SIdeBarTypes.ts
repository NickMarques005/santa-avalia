export interface SidebarStructure{
    title: string;
    items: SidebarMenuItem[];
}

export interface SidebarSettingsStructure{
    items: SidebarMenuItem[];
}

export interface SidebarAccountItem {
    isAccount: boolean;
}

export interface SidebarMenuItem {
    label?: string;
    path?: string;
    icon?: string;
    isPressable?: boolean;
    isAccount?: boolean;
}