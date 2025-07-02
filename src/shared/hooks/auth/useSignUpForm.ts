import { useState, ChangeEvent } from 'react';
import { ShowPasswordState, SignUpFormState } from '../../types/auth/authForm';
import { useRequestToast } from '../toast/useRequestToast';
import { validateField, validateForm } from '@/resources/validations/validateField';
import { signUpValidationSchema } from '@/resources/validations/auth/signUpValidationSchema';
import { useNavigate } from "react-router-dom";
import AuthPaths from '@/resources/paths/authPaths';
import { useUserRole } from '@/app/providers/auth/UserRoleProvider';
import { useAuthService } from '../api/auth/useAuthService';
import { Request_SignUpArgs } from '@/shared/types/api/services/serviceAuth';

export const useSignUpForm = () => {
    const { success, error } = useRequestToast();
    const navigate = useNavigate();
    const { performSignUpUser, loading: signUpLoading} = useAuthService();
    const { userRole } = useUserRole();

    const [signUpForm, setSignUpForm] = useState<SignUpFormState>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
        password: false,
        confirmPassword: false,
    });

    const [signUpFormErrors, setSignUpFormErrors] = useState<Partial<Record<keyof SignUpFormState, string>>>({});

    const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
        setShowPasswords((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    const handleInputChange = (field: keyof SignUpFormState) => (e: ChangeEvent<HTMLInputElement>) => {
        setSignUpForm((prev) => ({
            ...prev,
            [field]: e.target.value,
        }));
    };

    const handleSubmit = async (signUpForm: SignUpFormState) => {
        try {
            const signUpCredentials: Request_SignUpArgs = {
                name: signUpForm.name,
                email: signUpForm.email,
                password: signUpForm.password,
                role: userRole
            }

            const response = await performSignUpUser(signUpCredentials);

            if (response.success) {
                success(response.message || "Conta cadastrado com sucesso!");
                navigate(AuthPaths.SIGNIN);
            } else {
                error(response.error || "Erro ao criar conta.");
            }
        } catch (err) {
            console.error("Erro no cadastro: ", err);
            error("Erro inesperado ao criar conta.");
        }
    };

    const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleSubmit(signUpForm);
    };

    const signUpFormValidation = (signUpForm: SignUpFormState) => {
        const errors = validateForm(signUpValidationSchema, signUpForm); // Valida o formulário inteiro
        const hasErrors = Object.keys(errors).length > 0; // Verifica se há algum erro
        return !hasErrors;
    }

    const signUpFormInputFieldValidation = (field: keyof SignUpFormState) => {
        const error = validateField(signUpValidationSchema, field, signUpForm); // Validação dos campos do formulário cadastro
        setSignUpFormErrors((prev) => ({
            ...prev,
            [field]: error,
        }));
    }

    return {
        signUpForm,
        handleInputChange,
        onFormSubmit,
        signUpLoading,
        togglePasswordVisibility,
        showPasswords,
        signUpFormValidation,
        signUpFormErrors,
        signUpFormInputFieldValidation
    };
};