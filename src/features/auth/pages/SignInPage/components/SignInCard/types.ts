import { UserRole } from "@shared/types/auth/userRole";
import { SignInFormLogic } from "@/shared/hooks/auth/useSignInForm";
import { UseGoogleProviderLogic } from "@/shared/hooks/auth/useGoogleProvider";
import { UseMicrosoftProviderLogic } from "@/shared/hooks/auth/useMicrosoftProvider";
import { UseUnisantaProviderLogic } from "@/shared/hooks/auth/useUnisantaProvider";

export interface SignInCardProps {
    background_img: string;
    userRole: UserRole;
    signInFormLogic: SignInFormLogic;
    googleProviderLogic: UseGoogleProviderLogic;
    microsoftProviderLogic: UseMicrosoftProviderLogic;
    unisantaProviderLogic: UseUnisantaProviderLogic;
}