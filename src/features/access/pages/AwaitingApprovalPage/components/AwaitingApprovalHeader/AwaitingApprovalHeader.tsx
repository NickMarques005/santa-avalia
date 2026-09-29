import styles from "./AwaitingApprovalHeader.module.scss";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";

const AwaitingApprovalHeader = () => {
  const { navigateToMainRoot } = useMainNavigation();
  return (
    <header className={styles.header}>
      <WrapperLogoApp
        navigateTo={navigateToMainRoot}
        size="4rem"
        showLabel={false}
        variant={"filled-red"}
      />
    </header>
  );
};

export default AwaitingApprovalHeader;