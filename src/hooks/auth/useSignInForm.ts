import { useState, ChangeEvent } from "react";
import { SignInFormState } from "@/types/auth/AuthFormTypes";
import { useLoading } from "../loading/useLoading";

export const useSignInForm = () => {
    const signInLoading = useLoading(true);

    const [signInForm, setSignInForm] = useState<SignInFormState>({
        email: "",
        password: "",
        rememberMe: false,
    });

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

    const handleSubmit = (signInForm: SignInFormState) => {
        console.log("Submit login:", signInForm);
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
        signInLoading
    };
};