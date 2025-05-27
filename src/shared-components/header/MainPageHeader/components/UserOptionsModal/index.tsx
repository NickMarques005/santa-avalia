import { userMainOptions } from "@/resources/options/UserMainOptions";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./user-option-modal.module.css";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/providers/auth/AuthProvider";
import { useUserOptionHandler } from "../../../../../hooks/options/useUserOptionHandler";
import { useAuthNavigation } from "@/hooks/navigation/nav-types/useAuthNavigation";

interface UserOptionsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const UserOptionsModal = ({ isOpen, onClose }: UserOptionsModalProps) => {
    const [show, setShow] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);
    const { logoutUser } = useAuth();
    const { navigateToSignIn } = useAuthNavigation();
    const { handleOptionClick } = useUserOptionHandler({
        logout: () => navigateToSignIn({replace: true}, logoutUser()),
        onUserModalClose: onClose
    });

    /**
     * Lógica de click fora do modal
     */
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                modalRef.current &&
                !modalRef.current.contains(event.target as Node)
            ) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, onClose]);

    /**
     * Lógica de animação do modal
     */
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
        <div
            ref={modalRef}
            className={`${styles.userMainModal} ${isOpen && show ? styles.show : styles.hide}`}
        >
            {userMainOptions.map((option, index) => (
                <button
                    key={index}
                    className={styles.userOptionButton}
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