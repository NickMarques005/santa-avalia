import React from "react";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import { exportSelectionTabOptions } from "@/features/form-builder/constants/exportSelectionTab.options";
import { FormSelectionTabType } from "@/features/form-builder/constants/importQuestionTab.options";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";

interface ExportTabBarProps {
  activeTab: FormSelectionTabType;
  onTabChange: (tab: FormSelectionTabType) => void;
  className?: string;
}

// Só 2 abas (Recente/Eventos) — não vale generalizar `FormSelectionTabBar`
// (painel de importação, 3 abas fixas) só por causa dessa diferença.
const ExportTabBar: React.FC<ExportTabBarProps> = ({ activeTab, onTabChange, className }) => {
  return (
    <div className={className} style={{ overflow: "hidden" }}>
      <HorizontalScrollSlider>
        <BaseTabsBar<FormSelectionTabType>
          tabs={exportSelectionTabOptions}
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
      </HorizontalScrollSlider>
    </div>
  );
};

export default ExportTabBar;
