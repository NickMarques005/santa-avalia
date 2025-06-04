import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { CircularOptionButtonProps } from "./types";
import * as Styled from "./CircularOptionButton.styled";

const CircularOptionButton = ({
    iconName,
    iconSize,
    iconColor,
    label,
    onClick,
    selected = false,
    variant,
    className,
    style
}: CircularOptionButtonProps) => {
    return (
        <Styled.OptionContainer
            onClick={onClick}
            selected={selected}
            variant={variant}
            className={className}
            style={style}
        >
            <Styled.IconWrapper selected={selected}>
                <BaseIcon name={iconName} size={iconSize} color={iconColor} />
            </Styled.IconWrapper>
            <Styled.Label variant={variant}>{label}</Styled.Label>
        </Styled.OptionContainer>
    );
};

export default CircularOptionButton;
