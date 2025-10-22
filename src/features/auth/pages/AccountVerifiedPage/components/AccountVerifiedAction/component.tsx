import BaseButton from "@/shared/components/toggle/button/BaseButton";
import styles from "./AccountVerifiedAction.module.scss";
import { AccountVerifiedActionProps } from "./types";

const AccountVerifiedAction: React.FC<AccountVerifiedActionProps> = ({ onClick }) => (
  <div className={styles.buttonContainer}>
    <BaseButton onClick={onClick} textLabel="OK" />
  </div>
);

export default AccountVerifiedAction;
