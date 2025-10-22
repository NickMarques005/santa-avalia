import { ShowPasswordState } from "@/shared/types/auth/authForm.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

export interface LinkEmailPasswordModalProps {
  onCancel: () => void;
  onLink: () => void;
  isLinking: boolean;
  values: {
    email: string;
    password: string;
  };
  errors: {
    email?: string;
    password?: string;
  };
  userRole: UserRole;
  handleChange: (field: "email" | "password") => (value: string) => void;
  showPasswords: ShowPasswordState;
  togglePasswordVisibility: (field: keyof ShowPasswordState) => void;
}