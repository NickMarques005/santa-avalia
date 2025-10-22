import React from "react";
import {
  SETTINGS_VIEWS,
  SETTINGS_VIEW_METADATA,
  SettingsViewType,
} from "../types/settings.view.types";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";
import SettingsInnerContent from "../components/SettingsInnerContent";

const EditEventSettingsLayout: React.FC = () => {
  return (
    <InternalNavigationProvider<SettingsViewType>
      initialView={SETTINGS_VIEWS.GROUPS}
      viewMetadata={SETTINGS_VIEW_METADATA}
    >
      <SettingsInnerContent />
    </InternalNavigationProvider>
  );
};

export default EditEventSettingsLayout;
