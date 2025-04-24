import AuthenticationHeader from "@/shared-components/header/AuthenticationHeader";
import { useUserRole } from "../../../providers/auth/UserRoleProvider";
import images from "../../../utils/ui/images/images";
import { useSignInForm } from "@/hooks/auth/useSignInForm";
import SignInCard from "./components/structure/SignInCard";
import "@styles/sections/auth-section.css";

const SignInLayout = () => {

    const { userRole, clearRole } = useUserRole();
    const {
        signInForm,
        handleInputChange,
        onFormSubmit,
        handleToggleRememberMe,
        signInLoading,
    } = useSignInForm();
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
                    signInForm={signInForm}
                    handleInputChange={handleInputChange}
                    onFormSubmit={onFormSubmit}
                    handleToggleRememberMe={handleToggleRememberMe}
                    loading={signInLoading.loading}
                />                    {/* Card de Login */}
            </div>
        </div>
    );
};

export default SignInLayout;