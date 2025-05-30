import { ChangeEvent, useEffect, useState } from "react"
import { useLoading } from "../loading/useLoading";
import { useRequestToast } from "../toast/useRequestToast";
import { validateField, validateForm } from "@/resources/validations/validateField";
import { resendAccountVerificationValidationSchema } from "@/resources/validations/auth/resendAccountVerificationValidationSchema";
import { ResendAccountVerificationFormState } from "@/types/auth/AuthFormTypes";
import { useAuthService } from "../api/auth/useAuthService";


export const useResendAccountVerification = () => {
    const { success, error } = useRequestToast();

    const resendAccountVerificationLoading = useLoading();
    const { performResendAccountVerification } = useAuthService();

    const [resendAccountVerificationForm, setResendAccountVerificationForm] = useState<ResendAccountVerificationFormState>({
        resendEmail: ""
    });
    const [resendAccountVerificationFormErrors, setResendAccountVerificationFormErrors] = useState<Partial<Record<keyof ResendAccountVerificationFormState, string>>>({});

    const [isWaiting, setIsWaiting] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(0);

    /** Campos do Input */

    const handleResendAccountVerificationInputChange = (field: keyof ResendAccountVerificationFormState) => (
        e: ChangeEvent<HTMLInputElement>
    ) => {
        setResendAccountVerificationForm((prev) => ({
            ...prev,
            [field]: e.target.value,
        }));
    }

    /** Validação */

    const validateResendForm = () => {
        const errors = validateForm(resendAccountVerificationValidationSchema, resendAccountVerificationForm);
        const hasErrors = Object.keys(errors).length > 0;
        return !hasErrors;
    };

    const resendAccountVerificationInputFieldValidation = (field: keyof ResendAccountVerificationFormState) => {
        const error = validateField(resendAccountVerificationValidationSchema, field, resendAccountVerificationForm);
        setResendAccountVerificationFormErrors((prev) => ({
            ...prev,
            [field]: error,
        }));
    };

    /** Contador */

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isWaiting && secondsLeft > 0) {
            interval = setInterval(() => {
                setSecondsLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(interval);
                        setIsWaiting(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }

        return () => {
            clearInterval(interval);
        };
    }, [isWaiting, secondsLeft]);

    /** Request de Reenvio de verificação*/

    const handleResendVerification = async () => {
        try {
            if (isWaiting) return; // impede novo envio

            resendAccountVerificationLoading.setLoading(true);

            const response = await performResendAccountVerification(resendAccountVerificationForm.resendEmail);
            console.log(response);
            if (response.success) {
                success(response.message || "Email de verificação de conta reenviado com sucesso!");
                setIsWaiting(true);
                if (response.data?.secondsLeft) {
                    setSecondsLeft(response.data?.secondsLeft);
                }
                setSecondsLeft(60); // sucesso, contador padrão de 60s
            } else {
                error(response.error || "Você precisa esperar para poder reenviar a verificação novamente.");
                // Se falhou mas veio secondsLeft no erro, começamos a contagem

                if (response.data?.secondsLeft) {
                    setIsWaiting(true);
                    setSecondsLeft(response.data.secondsLeft);
                }
            }
        }
        catch (err) {
            console.error("Houve um erro ao reenviar verificação: ", err);
            error("Houve um erro inesperado durante o reenvio de verificação. Tente novamente.");
        }
    };

    return {
        resendAccountVerificationForm,
        handleResendAccountVerificationInputChange,
        handleResendVerification,
        resendAccountVerificationLoading,
        isWaiting,
        secondsLeft,
        validateResendForm,
        resendAccountVerificationFormErrors,
        resendAccountVerificationInputFieldValidation,
    }
}