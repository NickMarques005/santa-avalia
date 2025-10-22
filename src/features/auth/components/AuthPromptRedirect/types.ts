import { UserRole } from "@/shared/types/auth/userRole.types";

export interface AuthPromptRedirectProps {
    promptText?: string;
    linkText?: string;
    to: string;
    userRole: UserRole;
    promptType?: "light" | "default";
}
