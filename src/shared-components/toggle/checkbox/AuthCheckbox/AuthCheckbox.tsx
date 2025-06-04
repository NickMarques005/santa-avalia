import { AuthCheckboxProps } from "./types";
import * as Styled from "./AuthCheckbox.styled";

const AuthCheckbox: React.FC<AuthCheckboxProps> = ({
    id,
    label,
    checked,
    onChange,
    isAdmin = false,
    disabled = false
}) => {
    return (
        <Styled.CheckboxContainer
            htmlFor={id}
            isAdmin={isAdmin}
            disabled={disabled}
        >
            <Styled.HiddenCheckbox
                type="checkbox"
                id={id}
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                disabled={disabled}
            />
            <Styled.Label>{label}</Styled.Label>
        </Styled.CheckboxContainer>
    );
};

export default AuthCheckbox;
