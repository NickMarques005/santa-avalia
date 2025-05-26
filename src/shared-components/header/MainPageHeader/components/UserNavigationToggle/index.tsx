import { useState } from "react";
import styles from "./user-navigation-toggle.module.css";
import UserOptionsModal from "../UserOptionsModal";
import UserButton from "@/shared-components/toggle/button/UserButton";

interface UserNavigationToggleProps {
    userName: string;
    accountImageUri?: string;
}

const UserNavigationToggle = ({ userName, accountImageUri }: UserNavigationToggleProps) => {
    const [open, setOpen] = useState(false);

    const handleToggle = () => {
        setOpen(prev => !prev);
    };

    const handleClose = () => {
        setOpen(false);
    };


    return (
        <div className={styles.userNavigationToggleContainer}>
            <UserButton
                userName={userName}
                accountImageUri={accountImageUri}
                open={open}
                onToggle={handleToggle}
            />
            <UserOptionsModal isOpen={open} onClose={handleClose} />
        </div>
    );
};

export default UserNavigationToggle;