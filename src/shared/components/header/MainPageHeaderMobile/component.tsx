import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import styles from "./MainPageHeaderMobile.module.scss";

const MainPageHeaderMobile: React.FC = () => {
  const { navigateToMainRoot } = useMainNavigation();

  return (
    <header className={styles.header}>
      <BaseLogoApp isLink navigateTo={navigateToMainRoot} />
      <button className={styles.menuButton}>
        <BaseIcon name="FaBars" size={25} color="#ad4040" />
      </button>
    </header>
  );
};

export default MainPageHeaderMobile;