import {
  useCheckUserAccount,
  useCreateUserSession,
  useSignUpUser,
  useVerifyAccountUser,
  useResendVerificationEmail,
  useSsoSignUpUser,
  useSsoSignInUser,
  useSignOutUser,
  useResetPassword,
  useRequestPasswordReset,
  useValidateResetPasswordToken,
} from '@/features/auth/services';
import { useGetCustomToken } from '@/features/auth/services/getCustomToken';

export const useAuthService = () => {
  const checkUserAccount = useCheckUserAccount();
  const createSession = useCreateUserSession();
  const signUp = useSignUpUser();
  const verifyAccount = useVerifyAccountUser();
  const resendVerification = useResendVerificationEmail();
  const ssoSignUp = useSsoSignUpUser();
  const ssoSignIn = useSsoSignInUser();
  const signOut = useSignOutUser();
  const requestPasswordReset = useRequestPasswordReset();
  const validateResetPasswordToken = useValidateResetPasswordToken();
  const resetPassword = useResetPassword();
  const getCustomToken = useGetCustomToken();

  return {
    checkUserAccount,
    createSession,
    signUp,
    verifyAccount,
    resendVerification,
    ssoSignUp,
    ssoSignIn,
    signOut,
    requestPasswordReset,
    validateResetPasswordToken,
    resetPassword,
    getCustomToken
  };
};
