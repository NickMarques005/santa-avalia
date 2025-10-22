import { UserRole } from "@/shared/types/auth/userRole.types";

export interface SingleSignOnContainerProps {
    onGoogleSignIn?: () => void;
    onMicrosoftSignIn?: () => void;
    onUnisantaSignIn?: () => void;
    dividerText?: string;
    textType?: "light" | "default";
    userRole: UserRole;
    loading: boolean;
}
