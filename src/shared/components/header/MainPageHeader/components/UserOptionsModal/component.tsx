import React from "react";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { userMainOptions } from "@/resources/options/UserMainOptions";
import { useAuth } from "@/app/providers/auth/AuthProvider";
import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { useUserOptionHandler } from "@/shared/hooks/options/useUserOptionHandler";

import * as Styled from "./component.styled";
import { UserOptionsModalProps } from "./types";
import { useUserOptionsModal } from "./hooks/useUserOptionModal";

const UserOptionsModal: React.FC<UserOptionsModalProps> = ({ isOpen, onClose }) => {
  const { logoutUser } = useAuth();
  const { navigateToSignIn } = useAuthNavigation();

  const { handleOptionClick } = useUserOptionHandler({
    logout: () => navigateToSignIn({ options: { replace: true }, task: logoutUser() }),
    onUserModalClose: onClose,
  });

  const { show, modalRef } = useUserOptionsModal({ isOpen, onClose });

  if (!show && !isOpen) return null;

  return (
    <Styled.ModalContainer isVisible={show} isOpen={isOpen} ref={modalRef}>
      {userMainOptions.map((option, index) => (
        <Styled.OptionButton key={index} onClick={() => handleOptionClick(option.key)}>
          <BaseIcon name={option.icon} size={15} color="#000000" />
          <span>{option.name}</span>
        </Styled.OptionButton>
      ))}
    </Styled.ModalContainer>
  );
};

export default UserOptionsModal;
