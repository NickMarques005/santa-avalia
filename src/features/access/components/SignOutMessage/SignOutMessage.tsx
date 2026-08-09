import styles from "./SignOutMessage.module.scss";
import { useSignOut } from "@/app/contexts/global/auth/SignOutContext/useSignOut";

const SignOutMessage = () => {
  const { handleLogout } = useSignOut();

  return (
    <div className={styles.messageContainer}>
      <span className={styles.messageText}>Deseja desconectar?</span>
      <button
        type="button"
        className={styles.signOutButton}
        onClick={handleLogout}
      >
        Sair da conta
      </button>
    </div>
  );
};

export default SignOutMessage;
