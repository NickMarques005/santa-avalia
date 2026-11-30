
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import styles from "./ReactivationRequestHeader.module.scss";

const ReactivationRequestHeader = () => {
  return (
    <header className={styles.header}>
      <WrapperLogoApp
        size="3.5rem"
        showLabel={false}
        variant={"default"}
      />
    </header>
  );
};

export default ReactivationRequestHeader;