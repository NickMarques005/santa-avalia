import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { CircularOptionButtonProps } from "./types";
import * as Styled from "./component.styled";

const CircularOptionButton = ({
    iconName,
    iconSize,
    iconColor,
    label,
    onClick,
    selected = false,
    colorVariant,
    positionVariant,
    className,
    style
}: CircularOptionButtonProps) => {
    return (
        <Styled.OptionContainer
            onClick={onClick}
            selected={selected}
            positionVariant={positionVariant}
            className={className}
            style={style}
        >
            <Styled.IconWrapper selected={selected} iconWrapperSize={iconSize && iconSize * 2.4}>
                <BaseIcon name={iconName} size={iconSize} color={iconColor} />
            </Styled.IconWrapper>
            <Styled.Label colorVariant={colorVariant}>{label}</Styled.Label>
        </Styled.OptionContainer>
    );
};

export default CircularOptionButton;
