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
  visible,
  progress = 0,
}) => {
  const darkTheme = progress > 50;

  return (
    <BaseToast toastId={toastId} visible={visible} revealColor="#e03b3b">
      <div
        className={styles.toastContent}
      >
        <div className={styles.iconWrapper}>
          <div
            className={styles.iconBackground}
            style={{
              background: darkTheme
                ? "linear-gradient(135deg, #fff, #ddd)"
                : "linear-gradient(135deg, #ff5f6d, #ff719c)",
            }}
          >
            <BaseIcon
              name="FaTriangleExclamation"
              size={22}
              color={darkTheme ? "#222" : "#fff"}
            />
          </div>
        </div>

        <div className={styles.textContent}>
          <strong style={{ color: darkTheme ? "#fff" : "#222" }}>Erro</strong>
          <p style={{ color: darkTheme ? "#eee" : "#666" }}>{message}</p>
        </div>

        <div className={styles.closeButton}>
          <IoClose size={24} color={darkTheme ? "#fff" : "#aaa"} />
        </div>
      </div>
    </BaseToast>
  );
};

export default RequestErrorToast;
