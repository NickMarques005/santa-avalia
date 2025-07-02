import { useState } from "react";
import { resetPasswordValidationSchema } from "@/resources/validations/auth/resetPasswordSchema";
import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { ShowPasswordState } from "@/shared/types/auth/authForm";

export const useResetPasswordFormHandling = () => {
    const { hardNavigateToSignIn } = useAuthNavigation();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
        password: false,
        confirmPassword: false,
    });
    const [passwordChanged, setPasswordChanged] = useState(false);  // Estado da senha alterada

    const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
        setShowPasswords((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    const onPasswordChanged = () => {
        setPasswordChanged(prev => !prev);
    }

    const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        setErrorMessage("");
    };

    const handleChangeConfirmPassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        setConfirmPassword(e.target.value);
        setErrorMessage("");
    };

    const handleResetPassword = async () => {
        const result = resetPasswordValidationSchema.safeParse({
            password,
            confirmPassword,
        });

        if (!result.success) {
            const confirmError = result.error.format().confirmPassword?._errors?.[0];
            const passwordError = result.error.format().password?._errors?.[0];
            setErrorMessage(confirmError || passwordError || "Erro ao redefinir a senha.");
            return;
        }

        // Simulação da redefinição de senha
        console.log("Senha redefinida com:", password);
        onPasswordChanged();
    };

    return {
        password,
        confirmPassword,
        errorMessage,
        passwordChanged,
        showPasswords,
        handleChangePassword,
        handleChangeConfirmPassword,
        handleResetPassword,
        hardNavigateToSignIn,
        togglePasswordVisibility
    };
};
