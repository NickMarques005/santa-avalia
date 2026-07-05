import { LuUserX } from "react-icons/lu";
import styles from "./ReactivationRequestBanner.module.scss";

const ReactivationRequestBanner = () => {
  return (
    <div className={styles.bannerContainer}>
      <div className={styles.iconOuter}>
        <div className={styles.iconInner}>
          <LuUserX className={styles.icon} />
        </div>
      </div>

      <div className={styles.textContent}>
        <h2 className={styles.title}>Sua conta está inativa</h2>
        <p className={styles.description}>
          Sua conta foi desativada por um administrador. Caso acredite que isso
          foi um engano ou queira solicitar a reativação, insira seu e-mail ou
          nome de usuário abaixo.
        </p>
      </div>
    </div>
  );
};

export default ReactivationRequestBanner;