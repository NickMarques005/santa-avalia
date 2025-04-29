import images from '@/utils/ui/images/images';
import { UserRole } from '@/types/auth/UserRoleTypes';
import { IconBubble } from '@/shared-components/bubble/IconBubble';
import SignInForm from '../SignInForm';
import './styles.css';
import { SignInFormLogic } from '@/hooks/auth/useSignInForm';
import AuthPaths from '@/resources/paths/authPaths';
import { UseGoogleProviderLogic } from '@/hooks/auth/useGoogleProvider';
import { UseMicrosoftProviderLogic } from '@/hooks/auth/useMicrosoftProvider';
import { UseUnisantaProviderLogic } from '@/hooks/auth/useUnisantaProvider';

interface SignCardProps {
    background_img: string;
    userRole: UserRole;
    signInFormLogic: SignInFormLogic;
    googleProviderLogic: UseGoogleProviderLogic;
    microsoftProviderLogic: UseMicrosoftProviderLogic;
    unisantaProviderLogic: UseUnisantaProviderLogic;
}

const SignInCard = ({
    background_img,
    userRole,
    signInFormLogic,
    googleProviderLogic,
    microsoftProviderLogic,
    unisantaProviderLogic
}: SignCardProps) => {
    const logoImageUnisantaWhite = images.generic_images.logo.unisanta_logo_original_icon_white;

    return (
        <div className={"authentication-card card-signin"}>
            <IconBubble
                imageSrc={logoImageUnisantaWhite}
                altText={"Imagem Logo da Unisanta"}
                bubbleVariant={userRole == "administrador" ? "sign-in-blue" : "sign-in-red"}
            />
            <div className={"auth-signin-bg-container"}>
                <img src={background_img} alt={"Imagem ilustrativa da Unisanta"} className={"sign-in-background"} />
            </div>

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
        </div>
    )
}

export default SignInCard;