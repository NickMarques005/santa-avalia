import { FormsTabType } from "@/shared/constants/options/tabs/form/desktopFormsTab.options";

export interface FormsTabBarProps {
    currentView: FormsTabType;
    navigateTo: (view: FormsTabType) => void;
}