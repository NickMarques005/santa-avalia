import LogoApp from "@/shared-components/logo/LogoApp";
import MainPageLinks from "@resources/links/MainPageLinks";
import NavigationLinks from "@shared-components/navigation/NavigationLinks";
import "./styles.css";

const MainPageHeader = () => {
    const mainPageNavigationLinks = MainPageLinks.mainNavigationLinks;
    const mainPageAuthenticationLinks = MainPageLinks.authenticationLinks;

    return (
        <header className="main-header">
            <LogoApp isLink={true}/>
            <NavigationLinks links={mainPageNavigationLinks} />
            <NavigationLinks links={mainPageAuthenticationLinks} />
        </header>
    );
};

export default MainPageHeader;