import { LuMailCheck } from "react-icons/lu";
import styles from "./ReactivationRequestedState.module.scss";

const ReactivationRequestedState = () => {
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
          Sua solicitação de reativação foi recebida. Um administrador irá
          analisar o seu caso em breve. Você será notificado assim que sua
          conta for reativada.
        </p>
      </div>

      <div className={styles.infoTag}>
        <span className={styles.infoTagDot} />
        <span className={styles.infoTagText}>Aguardando análise</span>
      </div>
    </div>
  );
};

export default ReactivationRequestedState;