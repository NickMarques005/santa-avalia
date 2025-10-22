import { useState, ChangeEvent } from "react";
import {
  validateField,
  validateForm,
  validateRefinesForField,
} from "@/shared/constants/validations/validateField";
import { signUpValidationSchema } from "@/shared/constants/validations/auth/signUpValidationSchema";
import {
  ShowPasswordState,
  SignUpFormState,
} from "@/shared/types/auth/authForm.types";

interface UseSignUpFormParams {
  signUp: (form: SignUpFormState) => Promise<boolean | void>;
}

export const useSignUpForm = ({ signUp }: UseSignUpFormParams) => {
  const [signUpForm, setSignUpForm] = useState<SignUpFormState>({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [signUpFormErrors, setSignUpFormErrors] = useState<
    Partial<Record<keyof SignUpFormState, string>>
  >({});
  const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
    password: false,
    confirmPassword: false,
  });

  const handleInputChange =
    (field: keyof SignUpFormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setSignUpForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const signUpFormValidation = (form: SignUpFormState) => {
    const errors = validateForm(signUpValidationSchema, form);
    return Object.keys(errors).length === 0;
  };

  const signUpFormInputFieldValidation = (field: keyof SignUpFormState) => {
    const baseError = validateField(signUpValidationSchema, field, signUpForm);
    const refineError = validateRefinesForField(
      signUpValidationSchema,
      field,
      signUpForm
    );

    setSignUpFormErrors((prev) => ({
      ...prev,
      [field]: baseError || refineError,
      ...(field === "password" || field === "confirmPassword"
        ? {
            confirmPassword: validateRefinesForField(
              signUpValidationSchema,
              "confirmPassword",
              signUpForm
            ),
          }
        : {}),
    }));
  };

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid = signUpFormValidation(signUpForm);
    if (isValid) await signUp(signUpForm);
  };

  return {
    signUpForm,
    signUpFormErrors,
    showPasswords,
    handleInputChange,
    togglePasswordVisibility,
    signUpFormValidation,
    signUpFormInputFieldValidation,
    onFormSubmit,
  };
};
