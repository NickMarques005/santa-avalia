// src/features/desktop/sub-features/library/templates/components/TemplatesStructure.tsx
import React, { ReactNode, useMemo, useCallback } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./TemplatesStructure.module.scss";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";
import TemplatesHeader from "../TemplatesHeader";
import TemplatesTabBar from "../TemplatesTabBar";
import TemplatesToolbar from "../shared/TemplatesToolbar";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { ManageTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageTemplatesDropdown.options";

export interface TemplatesStructureProps {
  children?: ReactNode;
}

const pathToTab = (pathname: string): TemplatesTabType => {
  const base = CompleteDesktopPaths.LIBRARY_TEMPLATES;
  const rel = pathname.replace(base, "").replace(/^\//, "").toLowerCase();

  if (rel.startsWith("disciplines") || rel.startsWith("disciplinas"))
    return "disciplines";
  if (rel.startsWith("reports") || rel.startsWith("relatorios"))
    return "reports";
  // default -> forms (covers "" and "forms")
  return "forms";
};

const TemplatesStructure: React.FC<TemplatesStructureProps> = ({
  children,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentTab = useMemo(
    () => pathToTab(location.pathname),
    [location.pathname],
  );

  const { search, handleSearch, onSearchChange } = useSearchInput();

  const onCreateTemplate = useCallback(() => {
    console.log("Criar template em", currentTab);
  }, [currentTab]);

  const onManageAction = useCallback(
    (value: ManageTemplatesOption) => {
      console.log("Ação de gerenciar templates:", value, "na tab:", currentTab);
    },
    [currentTab],
  );

  const navigateTo = useCallback(
    (tab: TemplatesTabType) => {
      switch (tab) {
        case "forms":
          navigate(`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`);
          break;
        case "disciplines":
          navigate(`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/disciplinas`);
          break;
        case "reports":
          navigate(`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/relatorios`);
          break;
        default:
          navigate(`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`);
      }
    },
    [navigate],
  );

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <TemplatesHeader />

        <div className={baseStyles.contentBox}>
          <div className={styles.topRow}>
            <TemplatesToolbar
              currentView={currentTab}
              search={{
                value: search,
                onSearch: handleSearch,
                onSearchChange,
              }}
              onCreateTemplate={onCreateTemplate}
              onManageAction={onManageAction}
            />

            <div className={styles.tabsContainer}>
              <TemplatesTabBar
                currentView={currentTab}
                navigateTo={navigateTo}
              />
            </div>
          </div>
          {children ?? <Outlet />}
        </div>
      </div>
    </section>
  );
};

export default TemplatesStructure;
