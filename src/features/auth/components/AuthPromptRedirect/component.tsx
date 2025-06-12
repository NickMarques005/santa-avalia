import { AuthPromptRedirectProps } from "./types";
import * as Styled from "./component.styled";
import { AuthLink } from "@/shared/components/toggle/link/AuthLink";

const AuthPromptRedirect = ({
    promptText,
    linkText = "link",
    to,
    userRole,
    promptType = "default",
}: AuthPromptRedirectProps) => {
    const getPromptLinkVariant = (): "admin" | "admin-light" | "default" | "default-light" => {
    if (userRole === "administrador") {
      return promptType === "light" ? "admin-light" : "admin";
    }
    return promptType === "light" ? "default-light" : "default";
  };

    return (
        <Styled.PromptContainer>
            <Styled.PromptText>{promptText}</Styled.PromptText>
            <AuthLink to={to} label={linkText} variant={getPromptLinkVariant()} />
        </Styled.PromptContainer>
    );
};

export default AuthPromptRedirect;
