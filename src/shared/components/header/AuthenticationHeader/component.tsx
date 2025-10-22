import React from "react";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { BaseIconProps } from "../../../types/components/icon.types";
import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import GenericButton from "@/shared/components/toggle/button/GenericButton";

import styles from "./AuthenticationHeader.module.scss";
import { AuthenticationHeaderProps } from "./types";
import clsx from "clsx";
import { useUserRole } from "@/app/contexts/global/auth/UserRoleContext";

const AuthenticationHeader: React.FC<AuthenticationHeaderProps> = ({
  clearRole,
  variant = "outline-white",
  clearRoleVariant = "default",
  showLabel = true,
  isMobile = false
}) => {
  const { navigateToMainRoot } = useMainNavigation();
  const { userRole } = useUserRole();

  const isAdmin = userRole === "administrador";
  const mobileRoleClass = isAdmin ? "admin" : "default";

  const hasClearRole = !!clearRole;

  const changeRoleSubVariant = () => {
    switch (clearRoleVariant) {
      case "default":
        return isAdmin ? "blue" : "red";
      case "outline":
        return isAdmin ? "blue-outline" : "red-outline";
      default:
        return isAdmin ? "blue" : "red";
    }
  };

  const changeRoleColor = (): string => {
    switch (clearRoleVariant) {
      case "default":
        return "#ffffff";
      case "outline":
        return isAdmin ? "#36267b" : "#7b2629";
      default:
        return "#FFFFFF";
    }
  };

  const changeRoleIcon: BaseIconProps = {
    name: "FaArrowRightArrowLeft",
    size: 18,
    color: changeRoleColor(),
  };

  return (
    <div className={styles.headerContainer}>
      <div className={clsx(
        styles.wrapper,
        !hasClearRole && styles.onlyMainContent
      )}>
        <div className={styles.mainContent}>
          <BaseLogoApp
            variant={variant}
            navigateTo={() => navigateToMainRoot()}
            showLabel={showLabel}
          />
        </div>
        <div className={styles.subHeaderContent}>
          {isMobile ? (
            <button
              onClick={clearRole}
              className={clsx(
                styles.clearRoleLinkMobile,
                styles[mobileRoleClass]
              )}
            >
              Trocar cargo
            </button>
          ) : (
            clearRole && (
              <GenericButton
                onClick={clearRole}
                textLabel="Trocar cargo"
                iconRight={changeRoleIcon}
                variant="auth-role"
                subVariant={changeRoleSubVariant()}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthenticationHeader;
