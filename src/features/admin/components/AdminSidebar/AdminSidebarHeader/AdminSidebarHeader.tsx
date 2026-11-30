import React from "react";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import styles from "./AdminSidebarHeader.module.scss";
import { AdminSidebarHeaderProps } from "./types";

const AdminSidebarHeader: React.FC<AdminSidebarHeaderProps> = ({ className = "" }) => {

    return (
        <div className={`${styles.header} ${className}`}>
            <WrapperLogoApp
                showLabel={false}
                size={"3rem"}
                variant={"filled-admin"}
                isLink={true}
            />
        </div>
    );
};


export default AdminSidebarHeader;