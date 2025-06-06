import { AuthPromptRedirectProps } from "./types";
import * as Styled from "./component.styled";
import { AuthLink } from "@/shared-components/toggle/link/AuthLink";

const AuthPromptRedirect = ({
    promptText,
    linkText = "link",
    to,
    userRole,
    promptType = "default",
}: AuthPromptRedirectProps) => {
    const promptLinkVariant = `
        prompt--link ${
            userRole === "administrador"
                ? promptType === "light"
                    ? "custom-light-admin-link"
                    : "admin-link"
                : promptType === "light"
                ? "custom-light-default-link"
                : "default-link"
        }
    `;

    return (
        <Styled.PromptContainer>
            <Styled.PromptText>{promptText}</Styled.PromptText>
            <AuthLink to={to} label={linkText} variant={promptLinkVariant} />
        </Styled.PromptContainer>
    );
};

export default AuthPromptRedirect;
