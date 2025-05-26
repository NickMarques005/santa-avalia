import LogoApp from "@/shared-components/logo/LogoApp";
import MainPageLinks from "@resources/links/MainPageLinks";
import AuthPageLinks from "@/resources/links/AuthPageLinks";
import NavigationLinks from "@shared-components/navigation/NavigationLinks";
import styles from "./main-page-header.module.css";
import { useUser } from "@/providers/user/UserProvider";
import UserNavigationToggle from "./components/UserNavigationToggle";
import { useEffect, useState } from "react";

const MainPageHeader = () => {
    const { user, userLoading } = useUser();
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
            <LogoApp isLink={true} />
            <NavigationLinks links={MainPageLinks} />
            {user ? (
                <UserNavigationToggle
                    userName={user.name}
                    accountImageUri={user.avatar}
                />
            ) : (
                <NavigationLinks links={AuthPageLinks} />
            )}
        </header>
    );
};

export default MainPageHeader;