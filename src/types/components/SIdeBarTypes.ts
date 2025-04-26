export interface SidebarStructure{
    title: string;
    icon: string;
    items: SidebarMenuItem[];
}

export interface SidebarMenuItem {
    label: string;
    path: string;
    icon: string;
}