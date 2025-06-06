
import { RememberMeAndForgotProps } from "./types";
import * as Styled from "./component.styled";
import { AuthCheckbox } from "@/shared-components/toggle/checkbox/AuthCheckbox";
import { AuthLink } from "@/shared-components/toggle/link/AuthLink";

const RememberMeAndForgot = ({
    remember,
    onToggleRemember,
    forgotPasswordPath,
    userRole,
    loading
}: RememberMeAndForgotProps) => {

    const isAdmin = userRole === "administrador";

    return (
        <Styled.Container>
            <AuthCheckbox
                id="remember"
                label="Lembre de mim"
                checked={remember}
                onChange={onToggleRemember}
                isAdmin={isAdmin}
                disabled={loading}
            />
            <AuthLink
                to={forgotPasswordPath}
                label={"Esqueceu a senha?"}
                variant={"prompt-link"}
            />
        </Styled.Container>
    );
};

export default RememberMeAndForgot;
