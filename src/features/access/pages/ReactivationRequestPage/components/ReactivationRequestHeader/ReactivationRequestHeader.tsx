
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import styles from "./ReactivationRequestHeader.module.scss";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";

const ReactivationRequestHeader = () => {
  const { navigateToMainRoot } = useMainNavigation();
  return (
    <header className={styles.header}>
      <WrapperLogoApp
        navigateTo={navigateToMainRoot}
        size="3.5rem"
        showLabel={false}
        variant={"default"}
      />
    </header>
  );
};

export default ReactivationRequestHeader;