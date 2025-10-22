import { userRoleOptions } from "@/shared/constants/options/menu/role/UserRole.options";
import { UserRoleSelectorProps } from "./types";
import styles from "./UserRoleSelector.module.scss";
import CircularOptionButton from "@/shared/components/option/CircularOptionButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const UserRoleSelector = ({ handleOptionSelection }: UserRoleSelectorProps) => {
    const { isBetween } = useResponsive();

    const isTabletOrAbove = isBetween("tablet", "desktopLarge");
    return (
        <div className={styles.container}>
            {userRoleOptions.map((option, index) => (
                <CircularOptionButton
                    key={index}
                    iconName={option.iconName}
                    label={option.label}
                    iconSize={40}
                    iconColor={"white"}
                    positionVariant={option.positionVariant}
                    colorVariant={isTabletOrAbove ? option.colorVariant : "white"}
                    onClick={() => handleOptionSelection(option.role)}
                />
            ))}
        </div>
    );
};

export default UserRoleSelector;
