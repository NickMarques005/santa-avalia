import { FC } from "react";
import UserSessionItem from "../UserSessionItem";
import { UserSessionListProps } from "./types";
import styles from "./UserSessionList.module.scss";

const UserSessionList: FC<UserSessionListProps> = ({
  sessions,
  onSessionDetails,
}) => {
  return (
    <div className={styles.list}>
      {sessions.map((session) => (
        <UserSessionItem
          key={session.sessionId}
          session={session}
          onDetails={onSessionDetails}
        />
      ))}
    </div>
  );
};

export default UserSessionList;
