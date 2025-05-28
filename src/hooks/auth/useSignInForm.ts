import { useState, ChangeEvent } from "react";
import { ShowPasswordSignInState, SignInFormState } from "@/types/auth/AuthFormTypes";
import { useLoading } from "../loading/useLoading";
import { useRequestToast } from "../toast/useRequestToast";
import { validateField, validateForm } from "@/resources/validations/validateField";
import { signInValidationSchema } from "@/resources/validations/auth/signInValidationSchema";
import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { UseAuthService } from "../api/auth/useAuthService";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { Request_CheckUserAccountArgs } from "@/types/api/services/ServiceAuthTypes";
import { useUser } from "@/providers/user/UserProvider";
import { useDesktopNavigation } from "../navigation/nav-types/useDesktopNavigation";
import { useUserRole } from "@/providers/auth/UserRoleProvider";

export interface SignInFormLogic {
    signInForm: SignInFormState;
    signInFormErrors: Partial<Record<keyof SignInFormState, string>>;
    handleInputChange: (field: keyof SignInFormState) => (e: ChangeEvent<HTMLInputElement>) => void;
    handleToggleRememberMe: (checked: boolean) => void;
    onFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    signInFormValidation: (form: SignInFormState) => boolean;
    signInFormInputFieldValidation: (field: keyof SignInFormState) => void;
    signInLoading: LoadingStructure;
    showPasswords: ShowPasswordSignInState;
    togglePasswordVisibility: (field: keyof ShowPasswordSignInState) => void;
}

export const useSignInForm = (): SignInFormLogic => {
    const signInLoading = useLoading(false);
    const { success, error } = useRequestToast();
    const { performCheckUserAccount, performCreateSession } = UseAuthService(signInLoading.setLoading);
    const { refreshUser } = useUser();
    const { navigateToDashboardOverview } = useDesktopNavigation();
    const { userRole } = useUserRole();

    const [signInForm, setSignInForm] = useState<SignInFormState>({
        email: "",
        password: "",
        rememberMe: false,
    });

    const [signInFormErrors, setSignInFormErrors] = useState<Partial<Record<keyof SignInFormState, string>>>({});

    const [showPasswords, setShowPasswords] = useState<ShowPasswordSignInState>({
        password: false,
    });

    const togglePasswordVisibility = (field: keyof ShowPasswordSignInState) => {
        setShowPasswords((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    const handleInputChange = (field: keyof SignInFormState) => (
        e: ChangeEvent<HTMLInputElement>
    ) => {
        setSignInForm((prev) => ({
            ...prev,
            [field]: e.target.value,
        }));
    };

    const handleToggleRememberMe = (checked: boolean) => {
        setSignInForm((prev) => ({
            ...prev,
            rememberMe: checked,
        }));
    };

    const signInFormValidation = (signInForm: SignInFormState) => {
        const errors = validateForm(signInValidationSchema, signInForm);
        const hasErrors = Object.keys(errors).length > 0;
        return !hasErrors;
    };

    const signInFormInputFieldValidation = (field: keyof SignInFormState) => {
        const error = validateField(signInValidationSchema, field, signInForm);
        setSignInFormErrors((prev) => ({
            ...prev,
            [field]: error,
        }));
    };

    const handleSubmit = async (signInForm: SignInFormState) => {
        signInLoading.setLoading(true);

        try {
            const formValidation = signInFormValidation(signInForm);
            if (!formValidation) {
                error("Preencha todos os campos corretamente.");
                return;
            }
            const stopLoading = false;
            const sessionOnly = signInForm.rememberMe ? false : true;   // Se for para persistir o usuário ou seja RememberMe ativado, sessionOnly precisa estar desativado
            const credentials: Request_CheckUserAccountArgs = {
                email: signInForm.email,
                role: userRole
            }

            // 1. Checa se a conta está apta
            const checkResponse = await performCheckUserAccount(credentials, stopLoading);
            if (!checkResponse.success) {
                error(checkResponse.error || "Conta inválida ou não verificada.");
                return;
            }

            // 2. Faz login no Firebase para pegar o idToken
            const idToken = await firebaseAuthService.loginWithEmailPassword(signInForm.email, signInForm.password);

            // 3. Cria a sessão no backend
            const sessionResponse = await performCreateSession({ idToken, sessionOnly }, stopLoading);
            if (!sessionResponse.success) {
                // Algo deu errado ao criar sessão, força logout no Firebase
                await firebaseAuthService.logoutFromFirebase();
                error(sessionResponse.error || "Erro ao criar sessão.");
                return;
            }

            // Executa a busca dos dados do usuário
            const response = await refreshUser();

            // Caso usuário seja retornado com sucesso navegar para o desktop
            /**
             * Arrumar a navegação para poder navegar para state.path
             */
            navigateToDashboardOverview();

            const userName = response?.data?.name;

            // 4. Tudo deu certo
            success(`Bem-vindo(a) ao SantaAvalia ${userName || "Usuário"}!`);
            console.log(sessionResponse);

        } catch (err: any) {
            console.error(err);
            // Em caso de erro inesperado, garantir que o Firebase deslogue também
            await firebaseAuthService.logoutFromFirebase();
            if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
                return error("E-mail ou senha incorretos.");
            }

            if (err.code === "auth/user-not-found") {
                return error("Usuário não encontrado.");
            }

            error("Houve um erro inesperado. Tente novamente.");
        } finally {
            signInLoading.setLoading(false);
        }
    };


    const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleSubmit(signInForm);
    };

    return {
        signInForm,
        handleInputChange,
        handleToggleRememberMe,
        onFormSubmit,
        signInLoading,
        showPasswords,
        togglePasswordVisibility,
        signInFormErrors,
        signInFormValidation,
        signInFormInputFieldValidation
    };
};