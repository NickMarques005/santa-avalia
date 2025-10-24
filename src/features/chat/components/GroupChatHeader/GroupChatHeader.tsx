import { GroupChatHeaderProps } from "./types";
import styles from "./GroupChatHeader.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const GroupChatHeader = ({ event, onBack, canGoBack }: GroupChatHeaderProps) => {
  return (
    <div className={styles.header}>
      <div className={styles.actions}>
        {canGoBack && (
        <button className={styles.actionButton} onClick={onBack}>
          <BaseIcon name={"FaArrowLeft"} color={"white"} />
        </button>
      )}
      <button className={styles.actionButton} onClick={() => console.log("Configurações Gerais de Chat")}>
        <BaseIcon name={"RiChatSettingsLine"} color={"white"}/>
      </button>
      </div>
      <div className={styles.titleContainer}>
        <h3 className={styles.title}>{event.name}</h3>
      </div>
    </div>
  );
};

export default GroupChatHeader;
