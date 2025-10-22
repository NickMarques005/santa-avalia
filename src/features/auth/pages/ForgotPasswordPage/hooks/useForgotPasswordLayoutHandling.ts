import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { useState } from "react";

export const useForgotPasswordLayoutHandling = () => {
    const { hardNavigateToMainRoot } = useMainNavigation();
    const { hardNavigateToSignIn } = useAuthAppNavigation();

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