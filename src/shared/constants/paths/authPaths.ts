import { AuthAppUrl } from "../url/auth-app/AuthAppUrl";

export const AuthPaths = {
    ROOT: "/",
    SIGNIN: "/entrar",
    SIGNUP: "/criar-conta",
    ROLE_SELECTION: "/quem-é-você",
    VERIFY_ACCOUNT: "/verificar-conta",
    VERIFY_ACCOUNT_SUCCESS: "/verificar-conta/sucesso",
    FORGOT_PASSWORD: "/esqueceu-a-senha",
    RESET_PASSWORD: "/resetar-senha"
};

export const CompleteAuthPaths = Object.fromEntries(
  Object.entries(AuthPaths).map(([key, path]) => [key, `${AuthAppUrl}${path}`])
) as Record<keyof typeof AuthPaths, string>;
