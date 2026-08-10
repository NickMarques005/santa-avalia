import React from "react";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import styles from "./AppSidebarHeader.module.scss";
import { AppSidebarHeaderProps } from "./types";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";

const AppSidebarHeader: React.FC<AppSidebarHeaderProps> = ({ className = "" }) => {
    const { navigateToMainRoot } = useMainNavigation();

    return (
        <div className={`${styles.header} ${className}`}>
            <WrapperLogoApp
                showLabel={false}
                size={"3rem"}
                variant={"filled-red"}
                isLink={true}
                navigateTo={() => navigateToMainRoot()}
            />
        </div>
    );
};


export default AppSidebarHeader;