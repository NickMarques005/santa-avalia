import { GroupChatHeaderProps } from "./types";
import styles from "./GroupChatHeader.module.scss";
import { FaArrowLeft } from "react-icons/fa6";
import { RiChatSettingsLine } from "react-icons/ri";
const GroupChatHeader = ({
  event,
  onBack,
  canGoBack
}: GroupChatHeaderProps) => {
  return <div className={styles.header}>
      <div className={styles.actions}>
        {canGoBack && <button className={styles.actionButton} onClick={onBack}>
          <FaArrowLeft color={"white"} />
        </button>}
      <button className={styles.actionButton} onClick={() => console.log("Configurações Gerais de Chat")}>
        <RiChatSettingsLine color={"white"} />
      </button>
      </div>
      <div className={styles.titleContainer}>
        <h3 className={styles.title}>{event.name}</h3>
      </div>
    </div>;
};
export default GroupChatHeader;