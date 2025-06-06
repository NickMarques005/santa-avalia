
import { SingleSignOnContainerProps } from "./types";
import * as Styled from "./component.styled";
import { SSOButton } from "@/shared-components/toggle/button/SSOButton";

const SingleSignOnContainer = ({
    onGoogleSignIn,
    onMicrosoftSignIn,
    onUnisantaSignIn,
    dividerText = "ou entre com",
    textType = "default",
    userRole,
    loading
}: SingleSignOnContainerProps) => {

    const isAdmin = userRole === "administrador" ? "admin" : "default";

    return (
        <Styled.Container>
            <Styled.Divider>
                <Styled.Line />
                <Styled.DividerText $type={textType}>
                    {dividerText}
                </Styled.DividerText>
                <Styled.Line />
            </Styled.Divider>

            <Styled.ButtonsContainer>
                {userRole === "avaliador" ? (
                    <>
                        <SSOButton
                            type="button"
                            onClick={onGoogleSignIn}
                            provider="google"
                            disabled={loading}
                        />
                        <SSOButton
                            type="button"
                            onClick={onMicrosoftSignIn}
                            provider="microsoft"
                            disabled={loading}
                        />
                    </>
                ) : (
                    <SSOButton
                        type="button"
                        onClick={onUnisantaSignIn}
                        provider="unisanta"
                        variant={isAdmin}
                        disabled={loading}
                    />
                )}
            </Styled.ButtonsContainer>
        </Styled.Container>
    );
};

export default SingleSignOnContainer;
