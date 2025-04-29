import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import "./styles.css";

interface UserButtonProps {
    userName: string;
    accountImageUri?: string;
    open: boolean;
    onToggle: () => void;
}

const UserButton = ({ userName, accountImageUri, open, onToggle }: UserButtonProps) => {
    const firstName = userName.split(" ")[0];

    return (
        <button className="user-toggle-button" onClick={onToggle}>
            <div className="user-avatar">
                {accountImageUri ? (
                    <img src={accountImageUri} alt="Avatar Usuário" />
                ) : (
                    <BaseIcon
                        style={{ borderRadius: "40%" }}
                        name="FaUser"
                        color="#fff"
                        size={20}
                    />
                )}
            </div>
            <label className="user-name">{firstName}</label>
            <BaseIcon
                name={open ? "FaChevronUp" : "FaChevronDown"}
                color="#ded5d5"
                size={14}
            />
        </button>
    );
};

export default UserButton;