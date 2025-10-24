import BaseTabsBar from "@/shared/components/tab/BaseTabsBar";
import { FormsTabBarProps } from "./types";
import { desktopFormsTabOptions } from "@/shared/constants/options/tabs/form/desktopFormsTab.options";

const FormsTabBar = ({
    currentView,
    navigateTo
}: FormsTabBarProps) => {

    return (
        <BaseTabsBar
            tabs={desktopFormsTabOptions}
            activeTab={currentView}
            onTabChange={navigateTo}
        />
    )
}

export default FormsTabBar;