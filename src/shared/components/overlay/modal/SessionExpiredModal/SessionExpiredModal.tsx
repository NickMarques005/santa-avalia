import Button from "@/shared/components/controls/toggle/button/Button";
import { useEffect, useState } from "react";
import { AiOutlineClockCircle } from "react-icons/ai";
import styles from "./SessionExpiredModal.module.scss";
import BaseModal from "../BaseModal/BaseModal";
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
    <BaseModal size="md">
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
            <Button onClick={onClose}>{'Ir para login agora'}</Button>
          </div>
        </div>
      </div>

    </BaseModal>
  );
}
