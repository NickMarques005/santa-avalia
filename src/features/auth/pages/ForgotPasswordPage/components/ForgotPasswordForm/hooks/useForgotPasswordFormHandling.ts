import { useState, ChangeEvent } from "react";
import { forgotPasswordValidationSchema } from "@/shared/constants/validations/auth/forgotPasswordSchema";
import {
  validateField,
  validateForm,
} from "@/shared/constants/validations/validateField";
import { useResetPasswordHandler } from "@/shared/hooks/auth/useResetPasswordHandler";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";

interface ForgotPasswordFormHandlingParams {
  onSuccessEmailSend: (email: string) => void;
}

type ForgotPasswordFormState = {
  email: string;
};

export const useForgotPasswordFormHandling = ({
  onSuccessEmailSend,
}: ForgotPasswordFormHandlingParams) => {
  const { hardNavigateToSignIn } = useAuthAppNavigation();
  const { requestResetHandler, requestResetLoading } =
    useResetPasswordHandler();

  const [form, setForm] = useState<ForgotPasswordFormState>({ email: "" });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ForgotPasswordFormState, string>>
  >({});

  const handleChangeField =
    (field: keyof ForgotPasswordFormState) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: "" }));
    };

  const validateForgotPasswordForm = (formData: ForgotPasswordFormState) => {
    const validationErrors = validateForm(
      forgotPasswordValidationSchema,
      formData
    );
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const validateForgotPasswordField = (
    field: keyof ForgotPasswordFormState
  ) => {
    const fieldError = validateField(
      forgotPasswordValidationSchema,
      field,
      form
    );
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const handleSubmitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid = validateForgotPasswordForm(form);
    if (!isValid) return;

    const success = await requestResetHandler(form.email);
    if (success) {
      onSuccessEmailSend(form.email);
    }
  };

  return {
    email: form.email,
    errorMessage: errors.email,
    handleChangeEmail: handleChangeField("email"),
    validateForgotPasswordField,
    handleSubmitForm,
    hardNavigateToSignIn,
    isLoading: requestResetLoading,
  };
};
