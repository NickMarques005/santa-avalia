import { userMainOptions } from "@/resources/options/UserMainOptions";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import "./styles.css";
import { useEffect, useState } from "react";
import { useAuth } from "@/providers/auth/AuthProvider";
import { useUserOptionHandler } from "../../../../../hooks/options/useUserOptionHandler";

interface UserOptionsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const UserOptionsModal = ({ isOpen, onClose }: UserOptionsModalProps) => {
    const [show, setShow] = useState(false);
    const { logoutUser } = useAuth();
    const { handleOptionClick } = useUserOptionHandler({
        logout: logoutUser,
        onUserModalClose: onClose
    });

    useEffect(() => {
        if (isOpen) {
            setShow(true);
        } else {
            
            const timeout = setTimeout(() => {
                setShow(false);
                onClose(); 
            }, 300);

            return () => clearTimeout(timeout);
        }
    }, [isOpen, onClose]);

    if (!show && !isOpen) return null;

    return (
        <div className={`user-main-modal ${isOpen && show ? "show" : "hide"}`}>
            {userMainOptions.map((option, index) => (
                <button
                    key={index}
                    className="user-option-button"
                    onClick={() => handleOptionClick(option.key)}
                >
                    <BaseIcon name={option.icon} size={15} color={"#000000"} />
                    <span>{option.name}</span>
                </button>
            ))}
        </div>
    );
};

export default UserOptionsModal;