import { useState } from "react";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { userMainOptions } from "@/resources/options/UserMainOptions";
import "./styles.css";

interface UserButtonProps {
    userName: string;
    accountImageUri?: string;
}

const UserButton = ({ userName, accountImageUri }: UserButtonProps) => {
    const [open, setOpen] = useState(false);

    const handleToggle = () => {
        setOpen(prev => !prev);
    };

    return (
        <div className="user-button-wrapper">
            <button className="user-toggle-button" onClick={handleToggle}>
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
                <label className="user-name">{userName}</label>
                <BaseIcon
                    name={open ? "FaChevronUp" : "FaChevronDown"}
                    color={"#b0adad"}
                    size={14}
                />
            </button>

            {open && (
                <div className="user-main-modal">
                    {userMainOptions.map((option, index) => (
                        <button
                            key={index}
                            className="user-option-button"
                            onClick={option.onClick}
                        >
                            <BaseIcon name={option.icon} size={15} color={"#000000"} />
                            <span>{option.name}</span>

                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default UserButton;