// src/features/desktop/sub-features/workspace/forms/components/FormsStructure.tsx
import React, { ReactNode, useMemo } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import styles from "./FormsStructure.module.scss";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { FormsTabType } from "@/shared/constants/options/tabs/form/desktopFormsTab.options";
import FormsHeader from "../FormsHeader/component";
import FormsTabBar from "../FormsTabBar/component";

export interface FormsStructureProps {
    children?: ReactNode;
}

/**
 * Converte o pathname relativo da rota /formulários para a tab correta
 */
const pathToTab = (pathname: string): FormsTabType => {
    const base = CompleteDesktopPaths.WORKSPACE_MY_FORMS;
    const rel = pathname.replace(base, "").replace(/^\//, "").toLowerCase();

    if (rel.startsWith("projetos")) return "projectForms";
    if (rel.startsWith("proprio") || rel.startsWith("my") || rel.startsWith("meus")) return "myForms";
    return "general";
};

const FormsStructure: React.FC<FormsStructureProps> = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();

    const currentTab = useMemo(() => pathToTab(location.pathname), [location.pathname]);

    const navigateTo = (tab: FormsTabType) => {
        switch (tab) {
            case "general":
                navigate(CompleteDesktopPaths.WORKSPACE_MY_FORMS);
                break;
            case "myForms":
                navigate(`${CompleteDesktopPaths.WORKSPACE_MY_FORMS}/proprio`);
                break;
            case "projectForms":
                navigate(`${CompleteDesktopPaths.WORKSPACE_MY_FORMS}/projetos`);
                break;
            default:
                navigate(CompleteDesktopPaths.WORKSPACE_MY_FORMS);
        }
    };

    return (
        <section className={baseStyles.container}>
            <div className={baseStyles.wrapper}>
                <FormsHeader />
                <div className={baseStyles.contentBox}>
                    <div className={styles.tabsRow}>
                        <FormsTabBar currentView={currentTab} navigateTo={navigateTo} />
                    </div>
                    {children ?? <Outlet />}
                </div>
            </div>
        </section>
    );
};

export default FormsStructure;