
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import styles from "./ReactivationRequestHeader.module.scss";
import MainPaths from "@/shared/constants/paths/mainPaths";

const ReactivationRequestHeader = () => {
  return (
    <header className={styles.header}>
      <WrapperLogoApp
        navigateTo={() => (window.location.href = MainPaths.ROOT)}
        size="3.5rem"
        showLabel={false}
        variant={"default"}
      />
    </header>
  );
};

export default ReactivationRequestHeader;