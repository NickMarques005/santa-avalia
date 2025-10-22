import { useEffect } from "react";
import { BaseModalProps } from "./types";
import styles from "./BaseModal.module.scss";

const BaseModal = ({
  children,
  isBlocking = true,
  size = "md",
}: BaseModalProps) => {
  useEffect(() => {
    if (isBlocking) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isBlocking]);

  return (
    <div
      className={`${styles.modal} ${styles[size]}`}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  );
};

export default BaseModal;