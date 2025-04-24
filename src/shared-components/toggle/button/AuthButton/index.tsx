import "./styles.css";
import { UserRole } from "@/types/auth/UserRoleTypes";

interface AuthButtonProps {
    onClick?: () => void;
    textLabel: string;
    type?: "submit" | "reset" | "button";
    userRole: UserRole;
}

export default function AuthButton({
    onClick,
    textLabel,
    type = "submit",
    userRole,
}: AuthButtonProps) {
    const roleClass =
        userRole === "administrador"
            ? "custom-form-admin-button"
            : "custom-form-default-button";

    return (
        <button
            className={`button-auth-form ${roleClass}`}
            onClick={onClick}
            type={type}
        >
            <label className="auth-label">{textLabel}</label>
        </button>
    );
}