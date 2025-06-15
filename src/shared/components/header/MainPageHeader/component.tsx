import { useMainPageHeader } from "./hooks/useMainPageHeader";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useMainPageLinks } from "@/shared/hooks/links/useMainPageLinks";
import { useAuthPageLinks } from "@/shared/hooks/links/useAuthPageLinks";
import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import { NavigationLinks } from "@/shared/components/navigation/NavigationLinks";
import { UserNavigationToggle } from "./components/UserNavigationToggle";
import styles from "./MainPageHeader.module.scss";
import clsx from "clsx";

const MainPageHeader: React.FC = () => {
  const { user, userLoading, isVisible } = useMainPageHeader();
  const { navigateToMainRoot } = useMainNavigation();
  const mainLinks = useMainPageLinks();
  const authLinks = useAuthPageLinks();

  if (userLoading) {
    return null;
  }

  return (
    <header className={clsx(styles.header, { [styles.visible]: isVisible })}>
      <BaseLogoApp isLink navigateTo={navigateToMainRoot} />
      <NavigationLinks links={mainLinks} />
      {user ? (
        <UserNavigationToggle userName={user.name} accountImageUri={user.avatar} />
      ) : (
        <NavigationLinks links={authLinks} />
      )}
    </header>
  );
};

export default MainPageHeader;
