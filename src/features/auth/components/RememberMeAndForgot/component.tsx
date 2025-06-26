import { RememberMeAndForgotProps } from "./types";
import styles from "./RememberMeAndForgot.module.scss";
import AuthCheckbox from "@/shared/components/toggle/checkbox/AuthCheckbox";
import AuthLink from "@/shared/components/toggle/link/AuthLink";

const RememberMeAndForgot = ({
    remember,
    onToggleRemember,
    forgotPasswordPath,
    userRole,
    loading,
    variant = "default"
}: RememberMeAndForgotProps) => {
    const isAdmin = userRole === "administrador";

    const handleLinkType = () => {
        switch (variant) {
            case "default":
                return "prompt";
            case "light":
                return "prompt-light";
            default:
                return "prompt";
        }
    }

    return (
        <div className={styles.container}>
            <AuthCheckbox
                id={"remember"}
                label={"Lembre de mim"}
                checked={remember}
                onChange={onToggleRemember}
                isAdmin={isAdmin}
                disabled={loading}
                variant={variant}
            />
            <AuthLink
                to={forgotPasswordPath}
                label={"Esqueceu a senha?"}
                variant={handleLinkType()}
            />
        </div>
    );
};

export default RememberMeAndForgot;
