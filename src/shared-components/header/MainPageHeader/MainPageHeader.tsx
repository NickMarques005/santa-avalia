import { useMainPageHeader } from "./hooks/useMainPageHeader";
import { useMainNavigation } from "@/hooks/navigation/nav-types/useMainNavigation";
import { useMainPageLinks } from "@/hooks/links/useMainPageLinks";
import { useAuthPageLinks } from "@/hooks/links/useAuthPageLinks";
import { BaseLogoApp } from "@/shared-components/logo/BaseLogoApp";
import { NavigationLinks } from "@/shared-components/navigation/NavigationLinks";
import { UserNavigationToggle } from "./components/UserNavigationToggle";
import * as Styled from "./MainPageHeader.styled";

const MainPageHeader: React.FC = () => {
  const { user, userLoading, isVisible } = useMainPageHeader();
  const { navigateToMainRoot } = useMainNavigation();
  const mainLinks = useMainPageLinks();
  const authLinks = useAuthPageLinks();

  if (userLoading) {
    return null;
  }

  return (
    <Styled.Header visible={isVisible}>
      <BaseLogoApp isLink navigateTo={navigateToMainRoot} />
      <NavigationLinks links={mainLinks} />
      {user ? (
        <UserNavigationToggle userName={user.name} accountImageUri={user.avatar} />
      ) : (
        <NavigationLinks links={authLinks} />
      )}
    </Styled.Header>
  );
};

export default MainPageHeader;
