import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { BaseInputFieldProps } from "./types";
import * as Styled from "./BaseInputField.styled";

const BaseInputField = ({
    id,
    type = "text",
    placeholder,
    value,
    onChange,
    iconLeftName,
    iconRightName,
    iconSize = 20,
    iconColor = "#444",
    disabled = false,
    variant,
    onIconLeftPress,
    onIconRightPress,
    onBlur,
}: BaseInputFieldProps) => {
    return (
        <Styled.Container variant={variant} disabled={disabled}>
            {iconLeftName && (
                <Styled.IconContainer pressable={!!onIconLeftPress} onClick={onIconLeftPress}>
                    <BaseIcon name={iconLeftName} size={iconSize} color={iconColor} />
                    <Styled.Divider />
                </Styled.IconContainer>
            )}
            <Styled.InputContainer>
                <Styled.Input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    disabled={disabled}
                    variant={variant}
                />
            </Styled.InputContainer>
            {iconRightName && (
                <Styled.IconContainer pressable={!!onIconRightPress} onClick={onIconRightPress}>
                    <BaseIcon name={iconRightName} size={iconSize} color={iconColor} />
                </Styled.IconContainer>
            )}
        </Styled.Container>
    );
};

export default BaseInputField;
