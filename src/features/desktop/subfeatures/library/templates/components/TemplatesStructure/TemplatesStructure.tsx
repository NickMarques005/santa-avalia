import React, { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./TemplatesStructure.module.scss";
import TemplatesHeader from "../TemplatesHeader";
import TemplatesToolbar from "../shared/TemplatesToolbar";
import { useTemplateNavigation } from "../../hooks/useTemplateNavigation";
import { useTemplateSearch } from "../../hooks/useTemplateSearch";
import { useTemplateActions } from "../../hooks/useTemplateActions";
import RecentlyUsedTemplatesSlider from "../RecentlyUsedTemplatesSlider";
import { recentlyUsedTemplatesMock } from "@/features/templates/mocks/recentlyUsedMockData";
import TemplatesNavigationCards from "@/features/templates/components/TemplatesNavigationCards";

export interface TemplatesStructureProps {
  children?: ReactNode;
}

const TemplatesStructure: React.FC<TemplatesStructureProps> = ({
  children,
}) => {
  const { currentTab, navigateTo } = useTemplateNavigation();
  const search = useTemplateSearch();
  const { onCreateTemplate, onManageAction, onOpenRecentTemplate } =
    useTemplateActions(currentTab);

  return (
    <ScreenFrame header={<TemplatesHeader />}>
      <RecentlyUsedTemplatesSlider
        items={recentlyUsedTemplatesMock}
        onOpen={onOpenRecentTemplate}
      />

      <div className={styles.topRow}>
        <TemplatesToolbar
          currentView={currentTab}
          search={search}
          onCreateTemplate={onCreateTemplate}
          onManageAction={onManageAction}
        />

        <div className={styles.tabsContainer}>
          <TemplatesNavigationCards
            currentView={currentTab}
            navigateTo={navigateTo}
          />
        </div>
      </div>
      {children ?? <Outlet />}
    </ScreenFrame>
  );
};

export default TemplatesStructure;
