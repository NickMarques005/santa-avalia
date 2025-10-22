export interface SignUpFormState {
    name: string;
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface SignInFormState {
    email: string;
    password: string;
    rememberMe: boolean;
}

export interface ShowPasswordState {
    password: boolean;
    confirmPassword?: boolean;
}

export interface ResendAccountVerificationFormState {
    resendEmail: string;
}

export type SignUpFormFieldKey = 'name' | 'username' | 'email' | 'password' | 'confirmPassword';