import { UserRole } from "@/shared/types/auth/userRole.types";

export interface RememberMeAndForgotProps {
    remember: boolean;
    onToggleRemember: (checked: boolean) => void;
    forgotPasswordPath: string;
    userRole: UserRole;
    loading: boolean;
    variant?: "default" | "light";
}
