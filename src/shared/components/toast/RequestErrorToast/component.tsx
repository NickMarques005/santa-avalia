import BaseIcon from "@/shared/components/icon/BaseIcon";
import BaseToast from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./RequestErrorToast.module.scss";
import { IoClose } from "react-icons/io5";

interface RequestErrorToastProps extends SharedToastProps {
  progress?: number;
}

const RequestErrorToast: React.FC<RequestErrorToastProps> = ({
  toastId,
  message,
  visible
}) => {
  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressColor="linear-gradient(90deg,  #e03b3b, #c12d2d)"
      borderColor={"rgb(246, 117, 117)"}
    >
      <div className={styles.toastContent}>
        <div className={styles.iconWrapper}>
          <div className={styles.iconBackground}>
            <BaseIcon
              name="FaTriangleExclamation"
              size={22}
              color="#fff" // Ícone branco sobre fundo vermelho
            />
          </div>
        </div>

        <div className={styles.textContent}>
          <strong>Erro</strong>
          <p>{message}</p>
        </div>

        <div className={styles.closeButton}>
          <IoClose size={24} color="#aaa" />
        </div>
      </div>
    </BaseToast>
  );
};

export default RequestErrorToast;