import React from "react";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { userMainOptions } from "@/resources/options/UserMainOptions";
import { useAuth } from "@/app/providers/auth/AuthProvider";
import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { useUserOptionHandler } from "@/shared/hooks/options/useUserOptionHandler";

import styles from "./UserOptionsModal.module.scss";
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
    <div
      ref={modalRef}
      className={`${styles.modalContainer} ${show ? styles.visible : isOpen ? styles.hidden : ""}`}
    >
      {userMainOptions.map((option, index) => (
        <button
          key={index}
          onClick={() => handleOptionClick(option.key)}
          className={styles.optionButton}
        >
          <BaseIcon name={option.icon} size={15} color="#000000" />
          <span>{option.name}</span>
        </button>
      ))}
    </div>
  );
};

export default UserOptionsModal;
