import { UserRole } from "@shared/types/auth/userRole";
import { ShowPasswordSignUpState, SignUpFormState } from "@shared/types/auth/authForm";
import { UseGoogleProviderLogic } from "@/shared/hooks/auth/useGoogleProvider";
import { UseMicrosoftProviderLogic } from "@/shared/hooks/auth/useMicrosoftProvider";
import { UseUnisantaProviderLogic } from "@/shared/hooks/auth/useUnisantaProvider";

export interface SignUpFormProps {
  signUpForm: SignUpFormState;
  handleInputChange: (field: keyof SignUpFormState) => (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  userRole: UserRole;
  loading: boolean;
  showPasswords: ShowPasswordSignUpState;
  togglePasswordVisibility: (field: keyof ShowPasswordSignUpState) => void;
  signUpFormValidation: (signUpForm: SignUpFormState) => boolean;
  signUpFormErrors: Partial<Record<keyof SignUpFormState, string>>;
  signUpFormInputFieldValidation: (field: keyof SignUpFormState) => void;
  googleProviderLogic: UseGoogleProviderLogic;
  microsoftProviderLogic: UseMicrosoftProviderLogic;
  unisantaProviderLogic: UseUnisantaProviderLogic;
}
