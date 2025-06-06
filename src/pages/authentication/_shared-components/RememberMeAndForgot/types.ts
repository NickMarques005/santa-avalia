import { UserRole } from "@/types/auth/userRole";

export interface RememberMeAndForgotProps {
    remember: boolean;
    onToggleRemember: (checked: boolean) => void;
    forgotPasswordPath: string;
    userRole: UserRole;
    loading: boolean;
}
