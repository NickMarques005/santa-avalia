import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import BaseNavSidebar from "@/shared/components/navigation/nav-bar/BaseNavSidebar";
import BaseMobileNavSidebar from "@/shared/components/navigation/nav-bar/BaseMobileNavSidebar";
import { docNavSidebarSections } from "../../constants/docNavSidebar.sections";
import styles from "./DocumentationNavSidebar.module.scss";

const DocumentationNavSidebar = () => {
  const { isTabletDown } = useResponsive();

  if (isTabletDown) {
    return (
      <div className={styles.mobileWrapper}>
        <BaseMobileNavSidebar
          sections={docNavSidebarSections}
          variant="filled"
        />
      </div>
    );
  }

  return (
    <BaseNavSidebar
      sections={docNavSidebarSections}
      variant="filled"
      collapsible={true}
      className={styles.sidebar}
    />
  );
};

export default DocumentationNavSidebar;
