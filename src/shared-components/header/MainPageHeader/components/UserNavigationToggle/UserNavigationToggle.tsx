import React from "react";
import UserOptionsModal from "../UserOptionsModal/UserOptionsModal";
import { UserButton } from "@/shared-components/toggle/button/UserButton";
import { useUserNavigationToggle } from "./hooks/useUserNavigationToggle";
import * as Styled from "./UserNavigationToggle.styled";
import { UserNavigationToggleProps } from "./types";

const UserNavigationToggle: React.FC<UserNavigationToggleProps> = ({ userName, accountImageUri }) => {
  const { open, handleToggle, handleClose } = useUserNavigationToggle();

  return (
    <Styled.Container>
      <UserButton userName={userName} accountImageUri={accountImageUri} open={open} onToggle={handleToggle} />
      <UserOptionsModal isOpen={open} onClose={handleClose} />
    </Styled.Container>
  );
};

export default UserNavigationToggle;
