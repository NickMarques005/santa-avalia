import { useState, ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";
import {
  validateField,
  validateForm,
} from "@/shared/constants/validations/validateField";
import { reactivationRequestValidationSchema } from "./reactivationRequestValidationSchema";

export interface ReactivationRequestFormState {
  requestEmail: string;
}

type FormErrors = Partial<Record<keyof ReactivationRequestFormState, string>>;

interface UseReactivationRequestFormParams {
  onSubmit: (email: string) => Promise<void>;
  // userEmail continua sendo aceito como fallback
  userEmail?: string;
}

export const useReactivationRequestForm = ({
  onSubmit,
  userEmail,
}: UseReactivationRequestFormParams) => {
  const [searchParams] = useSearchParams();

  // Prioridade: query param (cross-app) > userEmail (user logado) > vazio
  const identifierFromQuery = searchParams.get("identifier") ?? "";
  const initialIdentifier = identifierFromQuery || userEmail || "";

  const [form, setForm] = useState<ReactivationRequestFormState>({
    requestEmail: initialIdentifier,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState<boolean>(false);

  const handleInputChange =
    (field: keyof ReactivationRequestFormState) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const validateSingleField = (field: keyof ReactivationRequestFormState) => {
    const value = form[field];
    const hasContent =
      typeof value === "string" ? value.trim().length > 0 : false;
    if (!hasContent && !submitAttempted) return;

    const error = validateField(reactivationRequestValidationSchema, field, form);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const validateFormFields = (
    formData: ReactivationRequestFormState,
  ): boolean => {
    const validationErrors = validateForm(
      reactivationRequestValidationSchema,
      formData,
    );
    return Object.keys(validationErrors).length === 0;
  };

  const handleFormSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    e.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validateForm(
      reactivationRequestValidationSchema,
      form,
    );
    const isValid = Object.keys(validationErrors).length === 0;

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    await onSubmit(form.requestEmail);
  };

  const isFormValid: boolean = validateFormFields(form);

  return {
    form,
    errors,
    handleInputChange,
    validateSingleField,
    handleFormSubmit,
    isFormValid,
  };
};