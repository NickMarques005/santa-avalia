import LogoApp from "@/shared-components/logo/LogoApp";
import MainPageLinks from "@resources/links/MainPageLinks";
import AuthPageLinks from "@/resources/links/AuthPageLinks";
import NavigationLinks from "@shared-components/navigation/NavigationLinks";
import "./styles.css";
import { useUser } from "@/providers/user/UserProvider";

const MainPageHeader = () => {
    const { user } = useUser();

    return (
        <header className="main-header">
            <LogoApp isLink={true}/>
            <NavigationLinks links={MainPageLinks} />

            <NavigationLinks links={AuthPageLinks} />
        </header>
    );
};

export default MainPageHeader;