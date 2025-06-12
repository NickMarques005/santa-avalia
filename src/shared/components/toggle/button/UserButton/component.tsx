import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import styles from "./UserButton.module.scss";
import { UserButtonProps } from "./types";

const UserButton: React.FC<UserButtonProps> = ({
  userName,
  accountImageUri,
  open,
  onToggle,
}) => {
  const firstName = userName.split(" ")[0];

  return (
    <button className={styles.container} onClick={onToggle}>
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
            color="#fff"
            size={20}
          />
        )}
      </div>
      <label className={styles.userName}>{firstName}</label>
      <BaseIcon
        name={open ? "FaChevronUp" : "FaChevronDown"}
        color="#ded5d5"
        size={14}
      />
    </button>
  );
};

export default UserButton;
