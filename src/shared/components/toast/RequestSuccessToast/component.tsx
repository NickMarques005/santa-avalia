import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { BaseToast } from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./RequestSuccessToast.module.scss";

const RequestSuccessToast: React.FC<SharedToastProps> = ({ toastId, message, visible }) => {
  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressBarColor="linear-gradient(90deg, #c281d6, #d87291, transparent)"
    >
      <div className={styles.toastContent}>
        <div className={styles.iconContainer}>
          <BaseIcon name="FaCircleCheck" size={24} color="#f6cece" />
        </div>
        <div className={styles.textContent}>
          <strong>Sucesso</strong>
          <p>{message}</p>
        </div>
      </div>
    </BaseToast>
  );
};

export default RequestSuccessToast;
