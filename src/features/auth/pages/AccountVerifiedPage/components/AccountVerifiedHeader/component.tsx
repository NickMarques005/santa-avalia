import WrapperLogoApp from "@/shared/components/logo/WrapperLogoApp";
import styles from "./AccountVerifiedHeader.module.scss";

const AccountVerifiedHeader = () => (
  <header className={styles.header}>
    <WrapperLogoApp isLink={false} size="4.4rem" showLabel={false} />
  </header>
);

export default AccountVerifiedHeader;
