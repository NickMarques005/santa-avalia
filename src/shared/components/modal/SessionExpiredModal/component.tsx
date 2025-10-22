import { useEffect, useState } from "react";
import { AiOutlineClockCircle } from "react-icons/ai";
import styles from "./SessionExpiredModal.module.scss";
import BaseModal from "../BaseModal/component";
import BaseButton from "../../toggle/button/BaseButton";
import { SessionExpiredModalProps } from "./types";

export default function SessionExpiredModal({ onClose }: SessionExpiredModalProps) {
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s - 1);
    }, 1000);
    const timeout = setTimeout(onClose, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onClose]);

  return (
    <BaseModal isBlocking={true} size="md" onClose={onClose}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.icon}>
            <AiOutlineClockCircle size={48} color="#cc3333" />
          </div>
          <h2 className={styles.title}>
            Sua sessão expirou.
          </h2>
          <p className={styles.message}>
            Você será redirecionado para o login em{" "}
            <strong>{seconds}</strong>s.
          </p>
          <div className={styles.actions}>
            <BaseButton textLabel={'Ir para login agora'} onClick={onClose} />
          </div>
        </div>
      </div>

    </BaseModal>
  );
}
