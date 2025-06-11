import images from "@/shared/utils/ui/images/images";
import { IconBubble } from "@/shared/components/bubble/IconBubble";
import AuthPaths from "@/resources/paths/authPaths";

import * as Styled from "./component.styled";
import { SignInCardProps } from "./types";
import { SignInForm } from "../SignInForm";

const SignInCard = ({
    background_img,
    userRole,
    signInFormLogic,
    googleProviderLogic,
    microsoftProviderLogic,
    unisantaProviderLogic
}: SignInCardProps) => {
    const logoImageUnisantaWhite = images.generic_images.logo.unisanta_logo_original_icon_white;

    const isAdmin = userRole === "administrador";
    const bubbleColor = isAdmin ? "#1B3C73" : "#9a3838";
    const borderColor = isAdmin ? "#C6D4EC" : "#f8dddd";

    return (
        <Styled.CardContainer>
            <Styled.BubbleWrapper>
                <IconBubble
                    imageSrc={logoImageUnisantaWhite}
                    altText={"Imagem Logo da Unisanta"}
                    bubbleColor={bubbleColor}
                    borderColor={borderColor}
                />
            </Styled.BubbleWrapper>

            <Styled.BackgroundContainer>
                <Styled.BackgroundImage
                    src={background_img}
                    alt={"Imagem ilustrativa da Unisanta"}
                />
            </Styled.BackgroundContainer>

            <SignInForm
                signInForm={signInFormLogic.signInForm}
                handleInputChange={signInFormLogic.handleInputChange}
                handleToggleRememberMe={signInFormLogic.handleToggleRememberMe}
                forgotPasswordPath={AuthPaths.FORGOT_PASSWORD}
                onFormSubmit={signInFormLogic.onFormSubmit}
                userRole={userRole}
                signInLoading={signInFormLogic.signInLoading}
                signInFormValidation={signInFormLogic.signInFormValidation}
                showPasswords={signInFormLogic.showPasswords}
                togglePasswordVisibility={signInFormLogic.togglePasswordVisibility}
                signInFormErrors={signInFormLogic.signInFormErrors}
                signInFormInputFieldValidation={signInFormLogic.signInFormInputFieldValidation}
                googleProviderLogic={googleProviderLogic}
                microsoftProviderLogic={microsoftProviderLogic}
                unisantaProviderLogic={unisantaProviderLogic}
            />
        </Styled.CardContainer>
    );
};

export default SignInCard;
