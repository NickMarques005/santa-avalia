import { ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import { useLoading } from '@/shared/hooks/loading/useLoading';
import { firebaseAuthService } from '@/resources/firebase/services/FirebaseAuthService';
import { useRequestToast } from '@/shared/hooks/toast/useRequestToast';
import { useAuthService } from '@/shared/hooks/api/auth/useAuthService';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const authLoading = useLoading();
  const { signOut } = useAuthService();
  const { success, error } = useRequestToast();

  const logoutUser = async (onSuccess?: () => void) => {
    try {
      const response = await signOut.mutateAsync();
      console.log(response);

      await firebaseAuthService.logoutFromFirebase();
      success('Você deslogou da sua conta com sucesso.');
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error('Erro ao fazer logout:', err);
      error('Erro inesperado ao fazer logout. Tente novamente');
      throw err;
    }
  };

  return (
    <AuthContext.Provider value={{ logoutUser, authLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
