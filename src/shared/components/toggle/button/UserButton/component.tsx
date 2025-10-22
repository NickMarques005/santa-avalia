import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./UserButton.module.scss";
import { UserButtonProps } from "./types";

const UserButton: React.FC<UserButtonProps> = ({
  userName,
  accountImageUri,
  open,
  onToggle,
  triggerRef
}) => {
  const firstName = userName.split(" ")[0];
  const buttonRef = triggerRef as React.RefObject<HTMLButtonElement>;

  return (
    <button 
    ref={buttonRef} 
    className={styles.container} 
    aria-pressed={!!open}
    onClick={onToggle}>
      <div className={styles.avatar}>
        {accountImageUri ? (
          <img
            src={accountImageUri}
            alt="Avatar Usuário"
            className={styles.avatarImage}
          />
        ) : (
          <BaseIcon
            style={{ borderRadius: "40%" }}
            name="FaUser"
            color="#666"
            size={20}
          />
        )}
      </div>
      <label className={styles.userName}>{firstName}</label>
      <BaseIcon
        name={open ? "FaChevronUp" : "FaChevronDown"}
        size={14}
        style={{ zIndex: 1 }}
      />
    </button>
  );
};

export default UserButton;
