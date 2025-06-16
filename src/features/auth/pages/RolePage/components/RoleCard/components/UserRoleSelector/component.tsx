import { userRoleOptions } from "@/resources/options/UserRoleOptions";
import { UserRoleSelectorProps } from "./types";
import styles from "./UserRoleSelector.module.scss";
import { CircularOptionButton } from "@/shared/components/option/CircularOptionButton";

const UserRoleSelector = ({ handleOptionSelection }: UserRoleSelectorProps) => {
    return (
        <div className={styles.container}>
            {userRoleOptions.map((option, index) => (
                <CircularOptionButton
                    key={index}
                    iconName={option.iconName}
                    label={option.label}
                    iconSize={40}
                    iconColor="white"
                    positionVariant={option.positionVariant}
                    colorVariant={option.colorVariant}
                    onClick={() => handleOptionSelection(option.role)}
                />
            ))}
        </div>
    );
};

export default UserRoleSelector;
