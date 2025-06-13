import React from "react";
import UserOptionsModal from "../UserOptionsModal/component";
import { UserButton } from "@/shared/components/toggle/button/UserButton";
import { useUserNavigationToggle } from "./hooks/useUserNavigationToggle";
import { UserNavigationToggleProps } from "./types";

import styles from "./UserNavigationToggle.module.scss";

const UserNavigationToggle: React.FC<UserNavigationToggleProps> = ({ userName, accountImageUri }) => {
  const { open, handleToggle, handleClose } = useUserNavigationToggle();

  return (
    <div className={styles.navigationContainer}>
      <UserButton
        userName={userName}
        accountImageUri={accountImageUri}
        open={open}
        onToggle={handleToggle}
      />
      <UserOptionsModal isOpen={open} onClose={handleClose} />
    </div>
  );
};

export default UserNavigationToggle;
