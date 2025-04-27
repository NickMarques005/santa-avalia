import { useState, ChangeEvent } from "react";
import { ShowPasswordSignInState, SignInFormState } from "@/types/auth/AuthFormTypes";
import { useLoading } from "../loading/useLoading";
import { useRequestToast } from "../toast/useRequestToast";
import { validateField, validateForm } from "@/resources/validations/validateField";
import { signInValidationSchema } from "@/resources/validations/auth/signInValidationSchema";

export interface SignInFormLogic {
    signInForm: SignInFormState;
    signInFormErrors: Partial<Record<keyof SignInFormState, string>>;
    handleInputChange: (field: keyof SignInFormState) => (e: ChangeEvent<HTMLInputElement>) => void;
    handleToggleRememberMe: (checked: boolean) => void;
    onFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    signInFormValidation: (form: SignInFormState) => boolean;
    signInFormInputFieldValidation: (field: keyof SignInFormState) => void;
    signInLoading: ReturnType<typeof useLoading>;
    showPasswords: ShowPasswordSignInState;
    togglePasswordVisibility: (field: keyof ShowPasswordSignInState) => void;
}

export const useSignInForm = (): SignInFormLogic => {
    const signInLoading = useLoading(false);
    const { success, error } = useRequestToast();

    const [signInForm, setSignInForm] = useState<SignInFormState>({
        email: "",
        password: "",
        rememberMe: false,
    });

    const [signInFormErrors, setSignInFormErrors] = useState<Partial<Record<keyof SignInFormState, string>>>({});

    const [showPasswords, setShowPasswords] = useState<ShowPasswordSignInState>({
        password: false,
    });

    const togglePasswordVisibility = (field: keyof ShowPasswordSignInState) => {
        setShowPasswords((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    const handleInputChange = (field: keyof SignInFormState) => (
        e: ChangeEvent<HTMLInputElement>
    ) => {
        setSignInForm((prev) => ({
            ...prev,
            [field]: e.target.value,
        }));
    };

    const handleToggleRememberMe = (checked: boolean) => {
        setSignInForm((prev) => ({
            ...prev,
            rememberMe: checked,
        }));
    };

    const signInFormValidation = (signInForm: SignInFormState) => {
        const errors = validateForm(signInValidationSchema, signInForm);
        const hasErrors = Object.keys(errors).length > 0;
        return !hasErrors;
    };

    const signInFormInputFieldValidation = (field: keyof SignInFormState) => {
        const error = validateField(signInValidationSchema, field, signInForm);
        setSignInFormErrors((prev) => ({
            ...prev,
            [field]: error,
        }));
    };

    const handleSubmit = (signInForm: SignInFormState) => {
        const formValidation = signInFormValidation(signInForm);
        if (!formValidation) {
            console.log("Preencha todos os campos antes de enviar.");
            error("Houve um erro inesperado.");
            return;
        }

        console.log("Submit login:", signInForm);
        success("Login efetuado com sucesso!");
    };


    const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleSubmit(signInForm);
    };

    return {
        signInForm,
        handleInputChange,
        handleToggleRememberMe,
        onFormSubmit,
        signInLoading,
        showPasswords,
        togglePasswordVisibility,
        signInFormErrors,
        signInFormValidation,
        signInFormInputFieldValidation
    };
};