import React from "react";
import styles from "./ManageUserInvitationsHeader.module.scss";
import { ManageUserInvitationsHeaderProps } from "./types";

const ManageUserInvitationsHeader: React.FC<ManageUserInvitationsHeaderProps> = ({
  title = "Gerenciar Solicitações",
  subtitle = "Revise e gerencie solicitações de usuários",
}) => {

  return (
    <div className={styles.pageHeader}>
      <div className={styles.headerTitle}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default ManageUserInvitationsHeader;