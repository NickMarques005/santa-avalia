import { userRoleOptions } from "@/resources/options/UserRoleOptions";
import { UserRoleSelectorProps } from "./types";
import * as Styled from "./component.styled";
import { CircularOptionButton } from "@/shared/components/option/CircularOptionButton";

const UserRoleSelector = ({ handleOptionSelection }: UserRoleSelectorProps) => {
    return (
        <Styled.Container>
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
        </Styled.Container>
    );
};

export default UserRoleSelector;
