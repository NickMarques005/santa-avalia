import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useState } from "react";

export const useForgotPasswordLayoutHandling = () => {
    const { hardNavigateToMainRoot } = useMainNavigation();
    const { hardNavigateToSignIn } = useAuthNavigation();

    const [emailSent, setEmailSent] = useState<string | null>(null);

    const handleSuccessEmailSend = (email: string) => {
        setEmailSent(email);
    };

    return {
        hardNavigateToMainRoot,
        hardNavigateToSignIn,
        emailSent,
        handleSuccessEmailSend,
    };
};