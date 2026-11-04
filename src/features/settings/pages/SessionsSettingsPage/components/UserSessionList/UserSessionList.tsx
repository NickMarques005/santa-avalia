import { FC } from "react";
import UserSessionItem from "../UserSessionItem";
import { UserSessionListProps } from "./types";
import styles from "./UserSessionList.module.scss";

const UserSessionList: FC<UserSessionListProps> = ({
  currentSession,
  otherSessions,
  onDetails,
  onRevoke,
  disabled,
}) => {
  return (
    <div className={styles.list}>
      {currentSession && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Sessão atual</h3>
          <div className={styles.card}>
            <UserSessionItem session={currentSession} onDetails={onDetails} onRevoke={onRevoke} disabled={disabled} />
          </div>
        </section>
      )}

      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Outros dispositivos</h3>
          <span className={styles.count}>{otherSessions.length}</span>
        </header>
        <div className={styles.card}>
          {otherSessions.length > 0 ? (
            otherSessions.map((session) => (
              <UserSessionItem
                key={session.sessionId}
                session={session}
                onDetails={onDetails}
                onRevoke={onRevoke}
                disabled={disabled}
              />
            ))
          ) : (
            <p className={styles.empty}>Nenhum outro dispositivo conectado à sua conta</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default UserSessionList;
