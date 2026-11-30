import { useUser } from "@/app/contexts/global/user/UserContext";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import { useEffect, useRef, useState } from "react";
import { isFirebaseError } from "@/shared/types/type-guards/isFirebaseError";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { useGetCustomToken } from "@/features/auth/services/getCustomToken";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { firebaseProviderService } from "@/resources/firebase/services/FirebaseProviderService";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { useSettingsLoginMethodsService } from "@/features/settings/hooks/useSettingsLoginMethodsService";
import { useLoginMethods } from "@/app/contexts/global/user/LoginMethodsContext";
import { ShowPasswordState } from "@/shared/types/auth/authForm.types";

export const useLinkEmailPasswordModalLinker = () => {
  const { user } = useUser();
  const { openModal, closeModal, updateModal } = useModalManager();
  const getCustomToken = useGetCustomToken();
  const { linkUserProvider } = useSettingsLoginMethodsService();
  const { refreshProviders } = useLoginMethods();
  const { error, success } = useRequestToast();
  const modalIdRef = useRef<string | null>(null);

  const [formValues, setFormValues] = useState({
    email: user?.email ?? "",
    password: "",
  });
  const [formErrors, setFormErrors] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPasswords, setShowPasswords] = useState<ShowPasswordState>({
    password: false,
  });

  const togglePasswordVisibility = (field: keyof ShowPasswordState) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleChange = (field: "email" | "password") => (value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

  const clearValues = () => {
    setFormValues({ email: user?.email ?? "", password: "" });
    setFormErrors({ email: "", password: "" });
  };

  const handleLink = async () => {
    if (!user) return;

    setIsSubmitting(true);
    setFormErrors({ email: "", password: "" });

    try {
      // 1. Pega token customizado do backend
      const res = await getCustomToken.refetch();

      if (!res.data?.data) {
        return error(
          "Houve um erro ao vincular provedor: o custom Token não foi recuperado."
        );
      }
      const customToken = res.data.data.customToken;

      // 2. Autentica temporariamente no client SDK
      const userAuth = await firebaseProviderService.signInWithCustomToken(
        customToken
      );

      await firebaseAuthService.linkWithEmailPassword(
        userAuth,
        formValues.email,
        formValues.password
      );

      // 3. O servidor confirma que o e-mail continua o mesmo da conta (senão desfaz o vínculo)
      const idToken = await userAuth.getIdToken(true);
      await linkUserProvider.mutateAsync({ idToken, providerId: "password" });
      await refreshProviders();

      if (modalIdRef.current) closeModal(modalIdRef.current);

      success("Provedor de Email/Senha vinculado com sucesso!", "Provedor vinculado com sucesso");
    } catch (error) {
      console.error("Erro ao vincular email/senha:", error);
      if (error instanceof DefaultRequestError) {
        setFormErrors((prev) => ({ ...prev, email: error.message }));
      } else if (isFirebaseError(error)) {
        if (error.code === "auth/email-already-in-use") {
          setFormErrors((prev) => ({
            ...prev,
            email: "Este e-mail já está vinculado a outra conta.",
          }));
        } else if (error.code === "auth/weak-password") {
          setFormErrors((prev) => ({
            ...prev,
            password: "Senha muito fraca.",
          }));
        } else {
          setFormErrors((prev) => ({
            ...prev,
            password: "Erro ao vincular. Tente novamente.",
          }));
        }
      }
    } finally {
      await firebaseProviderService.logoutClient();
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    clearValues();
    if (modalIdRef.current) closeModal(modalIdRef.current);
  };

  const showLinkEmailPasswordModal = () => {
    clearValues();

    modalIdRef.current = openModal({
      type: "LINK_EMAIL_PASSWORD",
      props: {
        onCancel: handleCancel,
        onLink: handleLink,
        handleChange,
        values: formValues,
        errors: formErrors,
        isLinking: isSubmitting,
        showPasswords: showPasswords,
        togglePasswordVisibility: togglePasswordVisibility,
        userRole: user?.role,
      },
      options: {
        isBlocking: false,
        onClose: handleCancel,
      },
    });
  };

  useEffect(() => {
    if (modalIdRef.current) {
      updateModal(modalIdRef.current, {
        values: formValues,
        errors: formErrors,
        isLinking: isSubmitting,
        showPasswords: showPasswords,
        onLink: handleLink,
      });
    }
  }, [formValues, formErrors, isSubmitting, showPasswords]);

  return {
    showLinkEmailPasswordModal,
  };
};
