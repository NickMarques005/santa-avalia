import styles from "./EmptyPendingEventsFallback.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const EmptyPendingEventsFallback = () => {
  return (
    <div className={styles.emptyContainer}>
      <div className={styles.iconContainer}>
        <BaseIcon name="LuClock4" size={32} />
      </div>
      <p>Não há eventos pendentes no momento.</p>
    </div>
  );
};

export default EmptyPendingEventsFallback;