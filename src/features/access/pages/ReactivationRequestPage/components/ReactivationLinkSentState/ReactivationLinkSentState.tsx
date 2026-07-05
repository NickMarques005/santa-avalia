import { LuMailOpen } from "react-icons/lu";
import styles from "./ReactivationLinkSentState.module.scss";

const ReactivationLinkSentState = () => {
  return (
    <div className={styles.container}>
      <div className={styles.iconOuter}>
        <div className={styles.iconInner}>
          <LuMailOpen className={styles.icon} />
        </div>
      </div>

      <div className={styles.textContent}>
        <h2 className={styles.title}>Verifique seu e-mail</h2>
        <p className={styles.description}>
          Se houver uma conta inativa com essas informações, você receberá um
          e-mail com o link de reativação em breve. O link é válido por{" "}
          <strong>24 horas</strong>.
        </p>
      </div>

      <div className={styles.infoTag}>
        <span className={styles.infoTagDot} />
        <span className={styles.infoTagText}>Link enviado por e-mail</span>
      </div>
    </div>
  );
};

export default ReactivationLinkSentState;
