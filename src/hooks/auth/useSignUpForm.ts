import { useState, ChangeEvent } from 'react';
import { ShowPasswordSignUpState, SignUpFormState } from '../../types/auth/AuthFormTypes';
import { useLoading } from '../loading/useLoading';
import { useRequestToast } from '../toast/useRequestToast';
import { validateField, validateForm } from '@/resources/validations/validateField';
import { signUpValidationSchema } from '@/resources/validations/auth/signUpValidationSchema';

export const useSignUpForm = () => {
    const signUpLoading = useLoading(true);
    const { success, error } = useRequestToast();

    const [signUpForm, setSignUpForm] = useState<SignUpFormState>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [showPasswords, setShowPasswords] = useState<ShowPasswordSignUpState>({
        password: false,
        confirmPassword: false,
    });

    const [signUpFormErrors, setSignUpFormErrors] = useState<Partial<Record<keyof SignUpFormState, string>>>({});

    const togglePasswordVisibility = (field: keyof ShowPasswordSignUpState) => {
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

    const handleSubmit = (signUpForm: SignUpFormState) => {

        console.log("Form enviado: ", signUpForm);
        success("Usuário cadastrado com sucesso!");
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