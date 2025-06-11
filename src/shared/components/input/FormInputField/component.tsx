import { FormInputFieldProps } from "./types";
import * as Styled from "./component.styled";
import { BaseInputField } from "../BaseInputField";

const FormInputField = ({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  errorMessage,
  errorMessageColor = "default",
  iconLeftName,
  iconRightName,
  iconSize,
  iconColor,
  disabled,
  variant,
  onIconLeftPress,
  onIconRightPress,
  onBlur,
}: FormInputFieldProps) => {
  return (
    <Styled.Container>
      <BaseInputField
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        iconLeftName={iconLeftName}
        iconRightName={iconRightName}
        iconSize={iconSize}
        iconColor={iconColor}
        disabled={disabled}
        variant={variant}
        onIconLeftPress={onIconLeftPress}
        onIconRightPress={onIconRightPress}
        onBlur={onBlur}
      />
      {errorMessage && <Styled.ErrorMessage color={errorMessageColor}>{errorMessage}</Styled.ErrorMessage>}
    </Styled.Container>
  );
};

export default FormInputField;
