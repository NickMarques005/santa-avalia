import { FormSelectionTabType } from "@/features/form-builder/constants/importQuestionTab.options";

export interface FormSelectionTabBarProps {
    activeTab: FormSelectionTabType;
    onTabChange: (tab: FormSelectionTabType) => void;
    className?: string;
}