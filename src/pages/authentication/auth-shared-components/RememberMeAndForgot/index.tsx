
import { UserRole } from "@/types/auth/UserRoleTypes";
import AuthCheckbox from "@/shared-components/toggle/checkbox/AuthCheckbox";
import AuthLink from "@/shared-components/toggle/link/AuthLink";
import "./styles.css";

export type AuthType = 'signup' | 'signin';

interface RememberMeAndForgotProps {
    remember: boolean;
    onToggleRemember: (checked: boolean) => void;
    forgotPasswordPath: string;
    userRole: UserRole;
    loading: boolean;
}

const RememberMeAndForgot = ({
    remember,
    onToggleRemember,
    forgotPasswordPath,
    userRole,
    loading
}: RememberMeAndForgotProps) => {

    const isAdmin = userRole == "administrador";

    return (
        <div className="remember-me-forgot-container">
            <AuthCheckbox
                id={"remember"}
                label={"Lembre de mim"}
                checked={remember}
                onChange={onToggleRemember}
                isAdmin={isAdmin}
                disabled={loading}
            />
            <AuthLink
                to={forgotPasswordPath}
                label="Esqueceu a senha?"
                variant={"prompt-link"}
            />
        </div>
    );
};

export default RememberMeAndForgot;