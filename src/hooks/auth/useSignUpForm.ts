import { useState, ChangeEvent } from 'react';
import { SignUpFormState } from '../../types/auth/AuthFormTypes';
import { useLoading } from '../loading/useLoading';

export const useSignUpForm = () => {
    const signUpLoading = useLoading();
    
    const [signUpForm, setSignUpForm] = useState<SignUpFormState>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleInputChange = (field: keyof SignUpFormState) => (e: ChangeEvent<HTMLInputElement>) => {
        setSignUpForm((prev) => ({
            ...prev,
            [field]: e.target.value,
        }));
    };

    const handleSubmit = (signUpForm: SignUpFormState) => {
        console.log("Form submitted", signUpForm);
        
    };

    const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleSubmit(signUpForm);
    };

    return {
        signUpForm,
        handleInputChange,
        onFormSubmit,
        signUpLoading
    };
};