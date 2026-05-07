import clsx from "clsx";
import styles from "./UserButton.module.scss";
import { UserButtonProps } from "./types";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import { FaRegUser, FaUser } from "react-icons/fa";

const UserButton: React.FC<UserButtonProps> = ({
  userName,
  accountImageUri,
  open,
  onToggle,
  triggerRef,
  mode = "light",
  isAdmin
}) => {
  const firstName = userName.split(" ")[0];
  const buttonRef = triggerRef as React.RefObject<HTMLButtonElement>;

  const UserIcon = open ? FaUser : FaRegUser;

  return (
    <button
      ref={buttonRef}
      className={clsx(styles.container, isAdmin && styles.customAdmin, styles[mode])}
      aria-pressed={!!open}
      onClick={onToggle}
    >
      <div className={styles.avatar}>
        {accountImageUri ? (
          <div className={styles.imageWrapper}>
            <img
              src={accountImageUri}
              alt="Avatar Usuário"
              className={styles.avatarImage}
            />
          </div>
        ) : (
          <UserIcon color="currentColor" size={18} />
        )}
      </div>
      <label className={styles.userName}>{firstName}</label>
      {open ? (
        <FaChevronUp className={styles.icon} color="currentColor" />
      ) : (
        <FaChevronDown className={styles.icon} color="currentColor" />
      )}
    </button>
  );
};

export default UserButton;
