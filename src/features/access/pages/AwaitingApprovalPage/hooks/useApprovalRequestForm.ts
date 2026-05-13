import { useState, ChangeEvent } from "react";
import { validateField, validateForm } from "@/shared/constants/validations/validateField";
import { approvalRequestValidationSchema } from "./approvalRequestValidationSchema";

export interface ApprovalRequestFormState {
  requestEmail: string;
}

type FormErrors = Partial<Record<keyof ApprovalRequestFormState, string>>;

interface UseApprovalRequestFormParams {
  onSubmit: (email: string) => Promise<void>;
  userEmail?: string;
}

export const useApprovalRequestForm = ({
  onSubmit,
  userEmail
}: UseApprovalRequestFormParams) => {
  const [form, setForm] = useState<ApprovalRequestFormState>({
    requestEmail: userEmail ?? "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState<boolean>(false);

  const handleInputChange =
    (field: keyof ApprovalRequestFormState) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const validateSingleField = (field: keyof ApprovalRequestFormState) => {
    const value = form[field];
    const hasContent =
      typeof value === "string" ? value.trim().length > 0 : false;

    if (!hasContent && !submitAttempted) return;

    const error = validateField(approvalRequestValidationSchema, field, form);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const validateFormFields = (
    formData: ApprovalRequestFormState
  ): boolean => {
    const validationErrors = validateForm(
      approvalRequestValidationSchema,
      formData
    );
    return Object.keys(validationErrors).length === 0;
  };

  const handleFormSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validateForm(
      approvalRequestValidationSchema,
      form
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