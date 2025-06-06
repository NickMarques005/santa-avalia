
import { useUserRole } from "@/providers/auth/UserRoleProvider";
import images from "@/utils/ui/images/images";

import { useSignInForm } from "@/hooks/auth/useSignInForm";
import { useGoogleProvider } from "@/hooks/auth/useGoogleProvider";
import { useMicrosoftProvider } from "@/hooks/auth/useMicrosoftProvider";
import { useUnisantaProvider } from "@/hooks/auth/useUnisantaProvider";

import * as Styled from "./SignInLayout.styled";
import { SignInCard } from "../components/SignInCard";
import { AuthenticationHeader } from "@/shared-components/header/AuthenticationHeader";

const SignInLayout = () => {
    const { userRole, clearRole } = useUserRole();

    const signInFormLogic = useSignInForm();
    const googleProviderLogic = useGoogleProvider();
    const microsoftProviderLogic = useMicrosoftProvider();
    const unisantaProviderLogic = useUnisantaProvider();

    const signInBackgroundImage = images.generic_images.background.sign_in_santa_background;

    return (
        <Styled.Container userRole={userRole}>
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
