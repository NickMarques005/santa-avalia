import {
  createEventTabOptions,
  CreateEventTabType,
} from "@/shared/constants/options/tabs/event/createEventTab.options";
import React from "react";
import { CreateEventTabBarProps } from "./types";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";

const CreateEventTabBar: React.FC<CreateEventTabBarProps> = ({
  activeTab,
  onTabChange,
  className,
}) => {
  return (
    <div className={className}>
      <BaseTabsBar<CreateEventTabType>
        tabs={createEventTabOptions}
        activeTab={activeTab}
        onTabChange={onTabChange}
      />
    </div>
  );
};

export default CreateEventTabBar;
