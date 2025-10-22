import { useState, ChangeEvent } from "react";
import {
  validateField,
  validateForm,
} from "@/shared/constants/validations/validateField";
import { resendAccountVerificationValidationSchema } from "@/shared/constants/validations/auth/resendAccountVerificationValidationSchema";
import { ResendAccountVerificationFormState } from "@/shared/types/auth/authForm.types";

interface UseResendVerificationFormParams {
  resendAccountVerification: (email: string) => Promise<void>;
}

export const useResendVerificationForm = ({
  resendAccountVerification,
}: UseResendVerificationFormParams) => {
  const [form, setForm] = useState<ResendAccountVerificationFormState>({
    resendEmail: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ResendAccountVerificationFormState, string>>
  >({});

  const handleInputChange =
    (field: keyof ResendAccountVerificationFormState) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const validateFormFields = () => {
    const validationErrors = validateForm(
      resendAccountVerificationValidationSchema,
      form
    );
    return Object.keys(validationErrors).length === 0;
  };

  const validateSingleField = (
    field: keyof ResendAccountVerificationFormState
  ) => {
    const error = validateField(
      resendAccountVerificationValidationSchema,
      field,
      form
    );
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid = validateFormFields();
    if (!isValid) return;

    await resendAccountVerification(form.resendEmail);
  };

  return {
    form,
    errors,
    handleInputChange,
    validateFormFields,
    validateSingleField,
    handleFormSubmit,
  };
};
