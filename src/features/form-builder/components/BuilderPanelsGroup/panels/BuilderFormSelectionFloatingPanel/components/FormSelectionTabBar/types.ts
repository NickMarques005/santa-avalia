import { FormSelectionTabType } from "@/shared/constants/options/tabs/form-builder/importQuestionTab.options";

export interface FormSelectionTabBarProps {
    activeTab: FormSelectionTabType;
    onTabChange: (tab: FormSelectionTabType) => void;
    className?: string;
}