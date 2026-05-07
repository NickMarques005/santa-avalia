import BaseNavSidebar from "@/shared/components/navigation/nav-bar/BaseNavSidebar";
import { settingsNavSidebarSections } from "../../constants/settingsNavSidebar.sections";

const SettingsNavSidebar = () => (
  <BaseNavSidebar
    sections={settingsNavSidebarSections}
    variant="subtle"
    scheme="none"
    collapsible={false}
  />
);

export default SettingsNavSidebar;
