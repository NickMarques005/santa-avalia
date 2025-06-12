import React from "react";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { BaseIconProps } from "../../../types/components/icon";
import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import { GenericButton } from "@/shared/components/toggle/button/GenericButton";

import styles from "./AuthenticationHeader.module.scss";
import { AuthenticationHeaderProps } from "./types";

const AuthenticationHeader: React.FC<AuthenticationHeaderProps> = ({
  clearRole,
  variant = "custom-white",
}) => {
  const { navigateToMainRoot } = useMainNavigation();

  const changeRoleIcon: BaseIconProps = {
    name: "FaArrowRightArrowLeft",
    size: 18,
    color: "white",
  };

  return (
    <div className={styles.headerContainer}>
      <BaseLogoApp
        type="outline-white"
        variant={variant}
        navigateTo={() => navigateToMainRoot()}
      />
      {clearRole && (
        <GenericButton
          onClick={() => clearRole()}
          textLabel="Trocar cargo"
          iconRight={changeRoleIcon}
          variant="no-color"
        />
      )}
    </div>
  );
};

export default AuthenticationHeader;
