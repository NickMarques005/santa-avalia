import { LuMailCheck } from "react-icons/lu";
import styles from "./ApprovalRequestedState.module.scss";

const ApprovalRequestedState = () => {
  return (
    <div className={styles.container}>
      <div className={styles.iconOuter}>
        <div className={styles.iconInner}>
          <LuMailCheck className={styles.icon} />
        </div>
      </div>

      <div className={styles.textContent}>
        <h2 className={styles.title}>Solicitação enviada!</h2>
        <p className={styles.description}>
          Sua solicitação de acesso foi recebida. Um administrador irá analisar
          e aprovar sua conta em breve. Você receberá uma notificação quando
          sua conta for ativada.
        </p>
      </div>

      <div className={styles.infoTag}>
        <span className={styles.infoTagDot} />
        <span className={styles.infoTagText}>Aguardando aprovação</span>
      </div>
    </div>
  );
};

export default ApprovalRequestedState;