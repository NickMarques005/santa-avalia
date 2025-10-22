import styles from "./WaitLayout.module.scss";
import BaseLoaderBox from "@/shared/components/loader/BaseLoaderBox";

const WaitLayout = () => {
  return (
    <div className={styles.waitContainer}>
      <div className={styles.waitIconWrapper}>
        <div className={styles.loadingIcon}>
          <BaseLoaderBox
            showMessage={false}
            size={280}
          />
        </div>
      </div>
    </div>
  );
};

export default WaitLayout;
