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