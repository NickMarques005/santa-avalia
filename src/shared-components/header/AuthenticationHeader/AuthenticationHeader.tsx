import React from "react";
import { useMainNavigation } from "@/hooks/navigation/nav-types/useMainNavigation";
import { BaseIconProps } from "../../../types/components/icon";
import { BaseLogoApp } from "@/shared-components/logo/BaseLogoApp";
import { GenericButton } from "@/shared-components/toggle/button/GenericButton";

import * as Styled from "./AuthenticationHeader.styled";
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
    <Styled.Container>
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
    </Styled.Container>
  );
};

export default AuthenticationHeader;
