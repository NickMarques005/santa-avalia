
import { userRoleOptions } from "@/resources/options/UserRoleOptions";
import CircularOptionButton from "@/shared-components/option/CircularOptionButton";
import { UserRole } from "@/types/auth/UserRoleTypes";
import "./styles.css";

interface UserRoleSelectorProps {
    handleOptionSelection: (option: UserRole) => void;
}

const UserRoleSelector = ({ handleOptionSelection }: UserRoleSelectorProps) => {
    return (
        <div className="role-selector-container">
            {userRoleOptions.map((option, index) => (
                <CircularOptionButton
                    key={index}
                    iconName={option.iconName}
                    label={option.label}
                    iconSize={40}
                    iconColor="white"
                    optionVariant={option.optionVariant}
                    onClick={() => handleOptionSelection(option.role)}
                />
            ))}
        </div>
    );
};

export default UserRoleSelector;