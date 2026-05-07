import BaseToast from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./RequestSuccessToast.module.scss";
import { IoClose } from "react-icons/io5";
import { FaCircleCheck } from "react-icons/fa6";
interface RequestSuccessToastProps extends SharedToastProps {
  progress?: number;
}
const RequestSuccessToast: React.FC<RequestSuccessToastProps> = ({
  toastId,
  message,
  visible
}) => {
  return <BaseToast toastId={toastId} visible={visible} progressColor="linear-gradient(90deg, #64d488, #28a745)" borderColor={"rgb(148, 236, 161)"}>
      <div className={styles.toastContent}>
        <div className={styles.iconWrapper}>
          <div className={styles.iconBackground}>
            <FaCircleCheck size={22} color="#fff" />
          </div>
        </div>

        <div className={styles.textContent}>
          <strong>Sucesso</strong>
          <p>{message}</p>
        </div>

        <div className={styles.closeButton}>
          <IoClose size={24} color="#aaa" />
        </div>
      </div>
    </BaseToast>;
};
export default RequestSuccessToast;