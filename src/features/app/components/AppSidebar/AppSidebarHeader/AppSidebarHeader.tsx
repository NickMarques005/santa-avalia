import React from "react";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import styles from "./AppSidebarHeader.module.scss";
import { AppSidebarHeaderProps } from "./types";

const AppSidebarHeader: React.FC<AppSidebarHeaderProps> = ({ className = "" }) => {

    return (
        <div className={`${styles.header} ${className}`}>
            <WrapperLogoApp
                showLabel={false}
                size={"3rem"}
                variant={"filled-red"}
                isLink={true}
            />
        </div>
    );
};


export default AppSidebarHeader;