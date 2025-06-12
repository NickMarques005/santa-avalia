
import { useUserRole } from "@/app/providers/auth/UserRoleProvider";
import images from "@/shared/utils/ui/images/images";

import { useSignInForm } from "@/shared/hooks/auth/useSignInForm";
import { useGoogleProvider } from "@/shared/hooks/auth/useGoogleProvider";
import { useMicrosoftProvider } from "@/shared/hooks/auth/useMicrosoftProvider";
import { useUnisantaProvider } from "@/shared/hooks/auth/useUnisantaProvider";

import * as Styled from "./layout.styled";
import { SignInCard } from "../components/SignInCard";
import { AuthenticationHeader } from "@/shared/components/header/AuthenticationHeader";

const SignInLayout = () => {
    const { userRole, clearRole } = useUserRole();

    const signInFormLogic = useSignInForm();
    const googleProviderLogic = useGoogleProvider();
    const microsoftProviderLogic = useMicrosoftProvider();
    const unisantaProviderLogic = useUnisantaProvider();

    const signInBackgroundImage = images.generic_images.background.sign_in_santa_background;

    const authBackground = userRole === "administrador" ? "custom-admin-background" : "custom-default-background";

    return (
        <Styled.Container className={`authContainer ${authBackground}`}>
            <AuthenticationHeader clearRole={clearRole} />
            <Styled.Content>
                <SignInCard
                    background_img={signInBackgroundImage}
                    userRole={userRole}
                    signInFormLogic={signInFormLogic}
                    googleProviderLogic={googleProviderLogic}
                    microsoftProviderLogic={microsoftProviderLogic}
                    unisantaProviderLogic={unisantaProviderLogic}
                />
            </Styled.Content>
        </Styled.Container>
    );
};

export default SignInLayout;
