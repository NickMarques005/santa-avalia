import { UserRole } from "@/types/auth/UserRoleTypes";
import "./styles.css";
import AuthLink from "@/shared-components/toggle/link/AuthLink";

interface AuthPromptRedirectProps {
    promptText?: string;
    linkText?: string;
    to: string;
    userRole: UserRole;
    promptType?: string;
}

const AuthPromptRedirect = ({
    promptText,
    linkText = "link",
    to,
    userRole,
    promptType
}: AuthPromptRedirectProps) => {

    const promptLinkVariant = `
            prompt--link ${userRole == "administrador" ?
                    promptType == "light" ? "custom-light-admin-link" :
                        "admin-link" : promptType == 'light' ? "custom-light-default-link" : "default-link"}`;

    return (
        <div className={`signup-prompt-container`}>
            <span className={`signup-prompt-text`}>{promptText}</span>
            <AuthLink to={to} label={linkText} variant={promptLinkVariant} />
        </div>
    );
};

export default AuthPromptRedirect;