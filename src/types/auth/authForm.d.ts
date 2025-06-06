export interface SignUpFormState {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface SignInFormState {
    email: string;
    password: string;
    rememberMe: boolean;
}

export interface ShowPasswordSignUpState {
    password: boolean;
    confirmPassword: boolean;
}

export interface ShowPasswordSignInState {
    password: boolean;
}

export interface ResendAccountVerificationFormState {
    resendEmail: string;
}

export type SignUpFormFieldKey = 'name' | 'email' | 'password' | 'confirmPassword';