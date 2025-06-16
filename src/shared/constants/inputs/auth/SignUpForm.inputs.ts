import { SignUpFormFieldKey } from "@shared/types/auth/authForm";

export type SignUpFormInputConfig = {
  id: string;
  type: string;
  placeholder: string;
  icon: string;
  iconRight?: {
    show: string;
    hide: string;
  };
  key: SignUpFormFieldKey;
};

export const signUpFormInputs: SignUpFormInputConfig[] = [
    {
        id: "name",
        type: "text",
        placeholder: "Nome completo",
        icon: "FaUser",
        key: "name"
    },
    {
        id: "email",
        type: "email",
        placeholder: "Email",
        icon: "FaEnvelope",
        key: "email"
    },
    {
        id: "password",
        type: "password",
        placeholder: "Senha",
        icon: "FaKey",
        iconRight: {
            show: "FaEye",
            hide: "FaEyeSlash"
        },
        key: "password"
    },
    {
        id: "confirm-password",
        type: "password",
        placeholder: "Confirmar senha",
        icon: "FaKey",
        iconRight: {
            show: "FaEye",
            hide: "FaEyeSlash"
        },
        key: "confirmPassword"
    }
];
