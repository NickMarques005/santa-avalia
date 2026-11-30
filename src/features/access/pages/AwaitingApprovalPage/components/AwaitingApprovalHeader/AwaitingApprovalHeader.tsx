import styles from "./AwaitingApprovalHeader.module.scss";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";

const AwaitingApprovalHeader = () => {
  return (
    <header className={styles.header}>
      <WrapperLogoApp
        size="4rem"
        showLabel={false}
        variant={"filled-red"}
      />
    </header>
  );
};

export default AwaitingApprovalHeader;