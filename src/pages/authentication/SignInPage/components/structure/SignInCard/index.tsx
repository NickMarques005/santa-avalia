import { ChangeEvent } from 'react';
import { SignInFormState } from '@/types/auth/AuthFormTypes';
import images from '@/utils/ui/images/images';
import { UserRole } from '@/types/auth/UserRoleTypes';
import { IconBubble } from '@/shared-components/bubble/IconBubble';
import SignInForm from '../SignInForm';
import './styles.css';

interface SignCardProps {
    background_img: string;
    userRole: UserRole;
    signInForm: SignInFormState;
    handleInputChange: (field: keyof SignInFormState) => (e: ChangeEvent<HTMLInputElement>) => void;
    handleToggleRememberMe: (checked: boolean) => void;
    onFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    loading: boolean;
}

const SignInCard = ({
    background_img,
    userRole,
    signInForm,
    handleInputChange,
    handleToggleRememberMe,
    onFormSubmit,
    loading,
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
                signInForm={signInForm}
                handleInputChange={handleInputChange}
                handleToggleRememberMe={handleToggleRememberMe}
                forgotPasswordPath="/esqueceu-senha"
                onFormSubmit={onFormSubmit}
                userRole={userRole}
                loading={loading}
            />
        </div>
    )
}

export default SignInCard;