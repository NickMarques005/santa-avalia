import { useState, ChangeEvent } from "react";
import { resetPasswordValidationSchema } from "@/shared/constants/validations/auth/resetPasswordSchema";
import {
  validateField,
  validateForm,
  validateRefinesForField,
} from "@/shared/constants/validations/validateField";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import { ShowPasswordState } from "@/shared/types/auth/authForm.types";
import { useLocation } from "react-router-dom";
import { useResetPasswordHandler } from "@/shared/hooks/auth/useResetPasswordHandler";

type ResetPasswordFormState = {
  password: string;
  confirmPassword: string;
};

export const useResetPasswordFormHandling = () => {
  const { hardNavigateToSignIn } = useAuthAppNavigation();
  const location = useLocation();
  const { changePasswordHandler, changePasswordLoading } = useResetPasswordHandler();

  const [form, setForm] = useState<ResetPasswordFormState>({
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ResetPasswordFormState, string>>
  >({});
  const [passwordChanged, setPasswordChanged] = useState(false);
  const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
    password: false,
    confirmPassword: false,
  });

  const handleChange =
    (field: keyof ResetPasswordFormState) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: "" }));
    };

  const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const validateResetPasswordForm = () => {
    const validationErrors = validateForm(resetPasswordValidationSchema, form);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const validateResetPasswordField = (field: keyof ResetPasswordFormState) => {
    const baseError = validateField(resetPasswordValidationSchema, field, form);
    const refineError = validateRefinesForField(
      resetPasswordValidationSchema,
      field,
      form
    );

    setErrors((prev) => ({
      ...prev,
      [field]: baseError || refineError,
      ...(field === "password" || field === "confirmPassword"
        ? {
            confirmPassword: validateRefinesForField(
              resetPasswordValidationSchema,
              "confirmPassword",
              form
            ),
          }
        : {}),
    }));
  };

  const getTokenFromUrl = () => {
    const params = new URLSearchParams(location.search);
    return params.get("token");
  };

  const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid = validateResetPasswordForm();
    if (!isValid) return;

    const token = getTokenFromUrl();
    if (!token) return;

    const success = await changePasswordHandler(token, form.password);
    if (success) setPasswordChanged(true);
  };

  return {
    ...form,
    errors,
    passwordChanged,
    showPasswords,
    handleChangePassword: handleChange("password"),
    handleChangeConfirmPassword: handleChange("confirmPassword"),
    handleResetPassword,
    validateResetPasswordField,
    togglePasswordVisibility,
    hardNavigateToSignIn,
    isLoading: changePasswordLoading
  };
};