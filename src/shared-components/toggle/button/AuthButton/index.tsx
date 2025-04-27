import GenericLoader from "@/shared-components/loader/GenericLoader";
import "./styles.css";
import { UserRole } from "@/types/auth/UserRoleTypes";

interface AuthButtonProps {
    style?: React.CSSProperties | undefined;
    onClick?: () => void;
    textLabel: string;
    type?: "submit" | "reset" | "button";
    userRole: UserRole;
    disabled?: boolean;
    loading?: boolean;
}

export default function AuthButton({
    onClick,
    textLabel,
    type = "submit",
    userRole,
    style,
    disabled = false,
    loading = false
}: AuthButtonProps) {
    const roleClass =
        userRole === "administrador"
            ? "custom-form-admin-button"
            : "custom-form-default-button";

    return (
        <button
            style={style}
            className={`button-auth-form ${roleClass} ${disabled && "disabled"}`}
            onClick={onClick}
            type={type}
            disabled={disabled}
        >{
                loading ?
                    <GenericLoader size={18} loading={loading} />
                    :
                    <label className="auth-label">{textLabel}</label>
            }
        </button>
    );
}