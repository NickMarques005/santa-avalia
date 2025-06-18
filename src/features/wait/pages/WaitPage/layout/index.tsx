import BaseLogoApp from "@/shared/components/logo/BaseLogoApp";
import { MoonLoader } from "react-spinners";
import styles from "./WaitLayout.module.scss";

const WaitLayout = () => {
  return (
    <div className={styles.waitContainer}>
      <div className={styles.waitIconWrapper}>
        <div className={styles.loadingIcon}>
          <BaseLogoApp
            variant={"custom-presentation"}
            type={"outline-white"}
            showLabel={false}
            isLink={false}
          />
        </div>
        <div className={styles.waitLoaderIcon}>
          <MoonLoader color="#FFFFFF" size={35} />
        </div>
      </div>
      <div className={styles.waitTextContainer}>
        <span>Aguarde um momento...</span>
      </div>
    </div>
  );
};

export default WaitLayout;
