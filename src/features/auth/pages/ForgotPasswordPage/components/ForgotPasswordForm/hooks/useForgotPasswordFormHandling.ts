import { forgotPasswordValidationSchema } from "@/resources/validations/auth/forgotPasswordSchema";
import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { useState } from "react";

interface ForgotPasswordFormHandlingParams {
    onSuccessEmailSend: (email: string) => void;
}

export const useForgotPasswordFormHandling = ({
    onSuccessEmailSend
}: ForgotPasswordFormHandlingParams) => {
    const { hardNavigateToSignIn } = useAuthNavigation();

    const [email, setEmail] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        setErrorMessage("");
    };

    const handleSendEmail = async () => {
        const result = forgotPasswordValidationSchema.safeParse({ email });

        if (!result.success) {
            setErrorMessage(result.error.format().email?._errors?.[0] || "Email inválido");
            return;
        }

        // Simulação do envio de e-mail
        console.log("Enviando e-mail para:", email);
        onSuccessEmailSend(email);
    };

    return {
        email,
        errorMessage,
        handleSendEmail,
        hardNavigateToSignIn,
        handleChangeEmail
    }
}