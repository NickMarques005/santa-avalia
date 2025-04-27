
import SSOButton from "@/shared-components/toggle/button/SSOButton";
import { UserRole } from "@/types/auth/UserRoleTypes";
import "./styles.css";

interface SingleSignOnContainerProps {
    onGoogleSignIn?: () => void;
    onMicrosoftSignIn?: () => void;
    onUnisantaSignIn?: () => void;
    dividerText?: string;
    textType?: string;
    userRole: UserRole;
    loading: boolean;
}

const SingleSignOnContainer = ({
    onGoogleSignIn,
    onMicrosoftSignIn,
    onUnisantaSignIn,
    dividerText = "ou entre com",
    textType = "default",
    userRole,
    loading
}: SingleSignOnContainerProps) => {
    
    const isAdmin = userRole == "administrador" ? "custom-admin" : "";
    
    return (
        <div className="sso-container">
            <div className="sso-divider">
                <span className="sso-line" />
                <span className={textType === "light" ? "sso-light-text" : "sso-default-text"}>
                    {dividerText}
                </span>
                <span className="sso-line" />
            </div>

            <div className="sso-buttons-container">
                {userRole === "avaliador" ? (
                    <>
                        <SSOButton
                            type={"button"}
                            onClick={onGoogleSignIn}
                            provider={"google"}
                            disabled={loading}
                        />
                        <SSOButton
                            type={"button"}
                            onClick={onMicrosoftSignIn}
                            provider={"microsoft"}
                            disabled={loading}
                        />
                    </>
                ) : (
                        <SSOButton
                            type={"button"}
                            onClick={onUnisantaSignIn}
                            provider={"unisanta"}
                            variant={isAdmin}
                            disabled={loading}
                        />
                )}
            </div>
        </div>
    );
};

export default SingleSignOnContainer;