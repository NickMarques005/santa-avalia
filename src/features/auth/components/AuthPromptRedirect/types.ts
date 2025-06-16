import { UserRole } from "@shared/types/auth/userRole";

export interface AuthPromptRedirectProps {
    promptText?: string;
    linkText?: string;
    to: string;
    userRole: UserRole;
    promptType?: "light" | "default";
}
