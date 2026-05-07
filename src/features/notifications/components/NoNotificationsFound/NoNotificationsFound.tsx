import styles from "./NoNotificationsFound.module.scss";
import { FaBellSlash } from "react-icons/fa6";

const NoNotificationsFound = () => {
  return (
    <div className={styles.noNotificationsContainer}>
      <div className={styles.iconBox}>
        <FaBellSlash size={45} color="#FFFFFF" />
      </div>

      <p className={styles.noNotificationsText}>
        Nenhum aviso importante disponível no momento.
      </p>
    </div>
  );
};

export default NoNotificationsFound;
