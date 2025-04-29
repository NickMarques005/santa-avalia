import AuthenticationHeader from "@/shared-components/header/AuthenticationHeader";
import { useUserRole } from "../../../providers/auth/UserRoleProvider";
import images from "../../../utils/ui/images/images";
import { useSignInForm } from "@/hooks/auth/useSignInForm";
import SignInCard from "./components/structure/SignInCard";
import "@styles/sections/auth-section.css";
import { useGoogleProvider } from "@/hooks/auth/useGoogleProvider";
import { useMicrosoftProvider } from "@/hooks/auth/useMicrosoftProvider";
import { useUnisantaProvider } from "@/hooks/auth/useUnisantaProvider";

const SignInLayout = () => {

    const { userRole, clearRole } = useUserRole();
    const signInFormLogic = useSignInForm();
    const googleProviderLogic = useGoogleProvider();
    const microsoftProviderLogic = useMicrosoftProvider();
    const unisantaProviderLogic = useUnisantaProvider();
    const signInBackgroundImage = images.generic_images.background.sign_in_santa_background;
    const authBackground = userRole == "administrador" ? "custom-admin-background" : "custom-default-background";
    
    return (
        <div className={`auth-container ${authBackground}`}>
            <AuthenticationHeader
                clearRole={clearRole}
            />         {/* Header de Autenticação */}
            <div className={"auth-content-container"}>
                <SignInCard
                    background_img={signInBackgroundImage}
                    userRole={userRole}
                    signInFormLogic={signInFormLogic}
                    googleProviderLogic={googleProviderLogic}
                    microsoftProviderLogic={microsoftProviderLogic}
                    unisantaProviderLogic={unisantaProviderLogic}
                />                    {/* Card de Login */}
            </div>
        </div>
    );
};

export default SignInLayout;