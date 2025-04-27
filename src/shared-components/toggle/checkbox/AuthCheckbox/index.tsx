import "./styles.css";

interface AuthCheckboxProps {
    id: string;
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    isAdmin?: boolean;
    disabled?: boolean;
}

const AuthCheckbox = ({
    id,
    label,
    checked,
    onChange,
    isAdmin = false,
    disabled = false
}: AuthCheckboxProps) => {
    const variant = isAdmin ? "checkbox-admin" : "";

    return (
        <label htmlFor={id} className={`auth-checkbox-container ${variant} ${disabled && "disabled"}`}>
            <input
                disabled={disabled}
                type="checkbox"
                id={id}
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
            />
            {label}
        </label>
    );
};

export default AuthCheckbox;