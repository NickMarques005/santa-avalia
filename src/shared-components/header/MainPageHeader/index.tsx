import LogoApp from "@/shared-components/logo/LogoApp";
import MainPageLinks from "@resources/links/MainPageLinks";
import AuthPageLinks from "@/resources/links/AuthPageLinks";
import NavigationLinks from "@shared-components/navigation/NavigationLinks";
import "./styles.css";
import { useUser } from "@/providers/user/UserProvider";
import UserNavigationToggle from "./components/UserNavigationToggle";
import { useEffect, useRef } from "react";

const MainPageHeader = () => {
    const { user, userLoading } = useUser();
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!userLoading) {
            const header = headerRef.current;
            if (header) {
                // Espera o próximo ciclo de renderização
                requestAnimationFrame(() => {
                    header.classList.add("visible");
                });
            }
        }
    }, [userLoading]); // reexecuta quando userLoading mudar

    if (userLoading) {
        return null; // nem renderiza nada enquanto carrega
    }

    return (
        <header ref={headerRef} className="main-header">
            <LogoApp isLink={true} />
            <NavigationLinks links={MainPageLinks} />
            {user ? (
                <UserNavigationToggle userName={user.name} accountImageUri={user.avatar} />
            ) : (
                <NavigationLinks links={AuthPageLinks} />
            )}
        </header>
    );
};

export default MainPageHeader;