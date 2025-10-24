import React from "react";
import {
  SETTINGS_VIEWS,
  SETTINGS_VIEW_METADATA,
  SettingsViewType,
} from "../../../types/edit/settings.view.types";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";
import SettingsInnerContent from "../../../components/edit/settings/SettingsInnerContent";

const EditEventSettingsPage: React.FC = () => {
  return (
    <InternalNavigationProvider<SettingsViewType>
      initialView={SETTINGS_VIEWS.GROUPS}
      viewMetadata={SETTINGS_VIEW_METADATA}
    >
      <SettingsInnerContent />
    </InternalNavigationProvider>
  );
};

export default EditEventSettingsPage;
