import { useState, ChangeEvent } from "react";
import {
  validateField,
  validateForm,
} from "@/shared/constants/validations/validateField";
import { signInValidationSchema } from "@/shared/constants/validations/auth/signInValidationSchema";
import {
  SignInFormState,
  ShowPasswordState,
} from "@/shared/types/auth/authForm.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

interface UseSignInFormParams {
  signIn: (
    form: SignInFormState,
    userRole: UserRole
  ) => Promise<boolean | void>;
  userRole: UserRole;
}

export const useSignInForm = (params: UseSignInFormParams) => {
  const [signInForm, setSignInForm] = useState<SignInFormState>({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [signInFormErrors, setSignInFormErrors] = useState<
    Partial<Record<keyof SignInFormState, string>>
  >({});
  const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
    password: false,
  });

  const handleInputChange =
    (field: keyof SignInFormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setSignInForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleToggleRememberMe = (checked: boolean) => {
    setSignInForm((prev) => ({ ...prev, rememberMe: checked }));
  };

  const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const signInFormValidation = (form: SignInFormState) => {
    const errors = validateForm(signInValidationSchema, form);
    return Object.keys(errors).length === 0;
  };

  const signInFormInputFieldValidation = (field: keyof SignInFormState) => {
    const error = validateField(signInValidationSchema, field, signInForm);
    setSignInFormErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleSignInSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault?.();

    const isValid = signInFormValidation(signInForm);
    if (!isValid) return;

    params.signIn(signInForm, params.userRole);
  };

  return {
    signInForm,
    signInFormErrors,
    showPasswords,
    handleInputChange,
    handleToggleRememberMe,
    togglePasswordVisibility,
    signInFormValidation,
    signInFormInputFieldValidation,
    handleSignInSubmit,
  };
};
