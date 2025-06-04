import LogoApp from "@/shared-components/logo/BaseLogoApp";

import NavigationLinks from "@shared-components/navigation/NavigationLinks";
import { useUser } from "@/providers/user/UserProvider";
import UserNavigationToggle from "./components/UserNavigationToggle";
import { useEffect, useState } from "react";
import { useMainNavigation } from "@/hooks/navigation/nav-types/useMainNavigation";
import styles from "./mainPageHeader.module.css";
import { useMainPageLinks } from "@/hooks/links/useMainPageLinks";
import { useAuthPageLinks } from "@/hooks/links/useAuthPageLinks";

const MainPageHeader = () => {
    const { user, userLoading } = useUser();
    const { navigateToMainRoot } = useMainNavigation();
    const mainLinks = useMainPageLinks();
    const authLinks = useAuthPageLinks();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (!userLoading) {
            requestAnimationFrame(() => {
                setIsVisible(true);
            });
        }
    }, [userLoading]);

    if (userLoading) {
        return null;
    }

    return (
        <header
            className={`${styles.mainHeader} ${isVisible ? styles.visible : ""}`}
        >
            <LogoApp isLink={true} navigateTo={() => navigateToMainRoot()}/>
            <NavigationLinks links={mainLinks} />
            {user ? (
                <UserNavigationToggle
                    userName={user.name}
                    accountImageUri={user.avatar}
                />
            ) : (
                <NavigationLinks links={authLinks} />
            )}
        </header>
    );
};

export default MainPageHeader;