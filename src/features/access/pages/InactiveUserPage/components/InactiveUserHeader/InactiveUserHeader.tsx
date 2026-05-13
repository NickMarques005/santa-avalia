
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import styles from "./InactiveUserHeader.module.scss";
import MainPaths from "@/shared/constants/paths/mainPaths";

const InactiveUserHeader = () => {
  return (
    <header className={styles.header}>
      <WrapperLogoApp
        navigateTo={() => (window.location.href = MainPaths.ROOT)}
        size="4.4rem"
        showLabel={false}
      />
    </header>
  );
};

export default InactiveUserHeader;