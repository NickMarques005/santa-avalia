import React, { useCallback, useMemo } from "react";
import { BuilderTabNavigationContext } from "./BuilderTabNavigationContext";
import {
    BuilderTabNavigationContextValue,
    BuilderTabNavigationProviderProps,
    BuilderTabSection
} from "./types";
import { useFormBuilderTabs } from "@/features/form-builder/hooks/navigation/useFormBuilderTabs";

const BuilderTabNavigationProvider: React.FC<BuilderTabNavigationProviderProps> = ({ children }) => {
    const { activeTab, onTabChange } = useFormBuilderTabs();

    const goToFormTab = useCallback(() => {
        onTabChange("form");
    }, [onTabChange]);

    const goToTemplatesTab = useCallback(() => {
        onTabChange("templates");
    }, [onTabChange]);

    const goToSettingsTab = useCallback(() => {
        onTabChange("settings");
    }, [onTabChange]);

    const moveToTab = useCallback((tab: BuilderTabSection) => {
        onTabChange(tab);
        console.log("Mudança de tab: ", tab);
    }, [onTabChange]);

    const value: BuilderTabNavigationContextValue = useMemo(
        () => ({
            activeTab: activeTab as BuilderTabSection,
            goToFormTab,
            goToTemplatesTab,
            goToSettingsTab,
            moveToTab,
            onTabChange,
        }),
        [
            activeTab,
            goToFormTab,
            goToTemplatesTab,
            goToSettingsTab,
            moveToTab,
            onTabChange,
        ]
    );

    return (
        <BuilderTabNavigationContext.Provider value={value}>
            {children}
        </BuilderTabNavigationContext.Provider>
    );
};

export default BuilderTabNavigationProvider;