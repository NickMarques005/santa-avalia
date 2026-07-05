import clsx from "clsx";
import { FaHourglassHalf } from "react-icons/fa6";
import styles from "./ApprovalRequestAlreadySentState.module.scss";

type Size = "sm" | "md" | "lg";

interface ApprovalRequestAlreadySentStateProps {
  size?: Size;
  className?: string;
}

const ApprovalRequestAlreadySentState = ({
  size = "md",
  className,
}: ApprovalRequestAlreadySentStateProps) => {
  if (size === "lg") {
    return (
      <div className={clsx(styles.containerLg, className)}>
        <div className={styles.iconOuter}>
          <div className={styles.iconInner}>
            <FaHourglassHalf className={styles.iconLg} />
          </div>
        </div>

        <div className={styles.textContent}>
          <h2 className={styles.titleLg}>Solicitação em análise</h2>
          <p className={styles.descriptionLg}>
            Você já possui uma solicitação de acesso pendente. Um administrador
            irá analisá-la em breve. Você receberá uma notificação quando sua
            conta for ativada.
          </p>
        </div>

        <div className={styles.infoTag}>
          <span className={styles.infoTagDot} />
          <span className={styles.infoTagText}>Aguardando aprovação</span>
        </div>
      </div>
    );
  }

  return (
    <div className={clsx(styles.container, styles[size], className)}>
      <div className={styles.iconWrapper}>
        <FaHourglassHalf className={styles.icon} />
      </div>
      <div className={styles.content}>
        <p className={styles.title}>Solicitação em análise</p>
        <p className={styles.description}>
          Você já possui uma solicitação pendente. Um administrador irá
          analisá-la em breve.
        </p>
      </div>
    </div>
  );
};

export default ApprovalRequestAlreadySentState;