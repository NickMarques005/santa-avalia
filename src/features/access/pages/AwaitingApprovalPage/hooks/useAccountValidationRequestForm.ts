import { useState, ChangeEvent } from "react";

interface UseAccountValidationFormParams {
  onSubmit: (message?: string) => Promise<void>;
}

export const useAccountValidationRequestForm = ({
  onSubmit,
}: UseAccountValidationFormParams) => {
  const [message, setMessage] = useState("");

  const handleMessageChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  const handleFormSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    e.preventDefault();
    await onSubmit(message.trim() || undefined);
  };

  return {
    message,
    handleMessageChange,
    handleFormSubmit,
  };
};
