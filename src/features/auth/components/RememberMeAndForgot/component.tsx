import { RememberMeAndForgotProps } from "./types";
import styles from "./RememberMeAndForgot.module.scss";
import { AuthCheckbox } from "@/shared/components/toggle/checkbox/AuthCheckbox";
import { AuthLink } from "@/shared/components/toggle/link/AuthLink";

const RememberMeAndForgot = ({
    remember,
    onToggleRemember,
    forgotPasswordPath,
    userRole,
    loading
}: RememberMeAndForgotProps) => {
    const isAdmin = userRole === "administrador";

    return (
        <div className={styles.container}>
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
                label={"Esqueceu a senha?"}
                variant={"prompt"}
            />
        </div>
    );
};

export default RememberMeAndForgot;
