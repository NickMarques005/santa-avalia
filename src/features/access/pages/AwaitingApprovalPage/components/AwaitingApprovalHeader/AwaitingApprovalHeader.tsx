import MainPaths from "@/shared/constants/paths/mainPaths";
import styles from "./AwaitingApprovalHeader.module.scss";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";

const AwaitingApprovalHeader = () => {
  return (
    <header className={styles.header}>
      <WrapperLogoApp
        navigateTo={() => (window.location.href = MainPaths.ROOT)}
        size="4.4rem"
        showLabel={false}
        variant={"filled-red"}
      />
    </header>
  );
};

export default AwaitingApprovalHeader;