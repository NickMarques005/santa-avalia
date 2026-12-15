import { useUser } from "@/app/contexts/global/user/UserContext";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { isInstitutionalEmail } from "@/shared/utils/email/isInstitucionalEmail";
import { useState, useMemo, useCallback } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { useRequestCreationService } from "@/features/request/hooks/useRequestCreationService";
import { useGetPublicAccessPolicy } from "@/resources/api/services/auth/getPublicAccessPolicy.api";

export const useChangeRoleHandling = () => {
  const { user } = useUser();
  const { requestRoleChange } = useRequestCreationService(false);
  const { success, error } = useRequestToast();
  const { loading: isSubmitting, setLoading: setIsSubmitting } =
    useLoading(false);

  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [justification, setJustification] = useState("");
  const [requestSent, setRequestSent] = useState(false);

  const { data: policyData } = useGetPublicAccessPolicy();
  const policy = policyData?.data;

  const emailIsInstitutional = useMemo(
    () => (user?.email && policy ? isInstitutionalEmail(user.email, policy.domains) : false),
    [user?.email, policy],
  );

  const canChangeDirectly = user?.role === "administrador";

  // Sem oferecer cargo em que a conta não conseguiria entrar (regras de acesso do admin).
  const availableRoles = useMemo((): NonNullable<UserRole>[] => {
    if (!user || !policy) return [];
    const base: NonNullable<UserRole>[] =
      user.role === "administrador" ? ["avaliador", "gerente"]
        : user.role === "gerente" ? ["administrador"]
          : ["gerente", "administrador"];
    return base.filter((role) => emailIsInstitutional || !policy.signInRequired.includes(role));
  }, [user, policy, emailIsInstitutional]);

  const canRequestChange = !canChangeDirectly && availableRoles.length > 0;
  const institutionalDomainsLabel = policy?.domains.map((d) => `@${d}`).join(", ") ?? "";

  const resetForm = useCallback(() => {
    setSelectedRole(null);
    setJustification("");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole || !user) return;

    const trimmedJustification = justification.trim();

    if (!canChangeDirectly && !trimmedJustification) {
      error("A justificativa é obrigatória para solicitar mudança de cargo.");
      return;
    }

    try {
      setIsSubmitting(true);

      await requestRoleChange({
        requestedRole: selectedRole,
        message: trimmedJustification,
      });

      resetForm();
      setRequestSent(true);
      success(
        canChangeDirectly
          ? "Cargo alterado com sucesso."
          : "Solicitação enviada e aguardando análise.",
        canChangeDirectly ? "Cargo atualizado com sucesso" : "Solicitação enviada com sucesso",
      );
    } catch (err) {
      console.error("Erro ao solicitar mudança de cargo:", err);
      if (isDefaultRequestError(err)) {
        error(err.message);
      } else {
        error("Ocorreu um erro inesperado. Tente novamente.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    selectedRole,
    setSelectedRole,
    justification,
    setJustification,
    handleSubmit,
    isSubmitting,
    requestSent,
    canRequestChange,
    canChangeDirectly,
    availableRoles,
    institutionalDomainsLabel,
    user,
  };
};
