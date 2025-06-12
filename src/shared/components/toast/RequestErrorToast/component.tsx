import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { BaseToast } from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./RequestErrorToast.module.scss";

const RequestErrorToast: React.FC<SharedToastProps> = ({ toastId, message, visible }) => {
  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressBarColor="linear-gradient(90deg, rgb(210, 49, 49), rgb(122, 62, 62))"
    >
      <div className={styles.toastContent}>
        <div className={styles.iconContainer}>
          <BaseIcon name="FaCircleXmark" size={24} color="#f6cece" />
        </div>
        <div className={styles.textContent}>
          <strong>Erro</strong>
          <p>{message}</p>
        </div>
      </div>
    </BaseToast>
  );
};

export default RequestErrorToast;
