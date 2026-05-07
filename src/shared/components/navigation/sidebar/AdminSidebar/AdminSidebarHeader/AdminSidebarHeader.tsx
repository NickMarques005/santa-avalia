import React from "react";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import styles from "./AdminSidebarHeader.module.scss";
import { AdminSidebarHeaderProps } from "./types";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";

const AdminSidebarHeader: React.FC<AdminSidebarHeaderProps> = ({ className = "" }) => {
    const { navigateToMainRoot } = useMainNavigation();

    return (
        <div className={`${styles.header} ${className}`}>
            <WrapperLogoApp
                showLabel={false}
                size={"3rem"}
                variant={"filled-admin"}
                isLink={true}
                navigateTo={() => navigateToMainRoot()}
            />
        </div>
    );
};


export default AdminSidebarHeader;