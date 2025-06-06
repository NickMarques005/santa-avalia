import { UserRole } from '@/types/auth/userRole';
import { SignInFormLogic } from '@/hooks/auth/useSignInForm';
import { UseGoogleProviderLogic } from '@/hooks/auth/useGoogleProvider';
import { UseMicrosoftProviderLogic } from '@/hooks/auth/useMicrosoftProvider';
import { UseUnisantaProviderLogic } from '@/hooks/auth/useUnisantaProvider';

export interface SignInFormProps extends SignInFormLogic {
    forgotPasswordPath: string;
    userRole: UserRole;
    googleProviderLogic: UseGoogleProviderLogic;
    microsoftProviderLogic: UseMicrosoftProviderLogic;
    unisantaProviderLogic: UseUnisantaProviderLogic;
}
