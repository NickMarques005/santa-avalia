import { useUser } from "@/app/contexts/global/user/UserContext";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { isInstitutionalEmail } from "@/shared/utils/email/isInstitucionalEmail";
import { useState, useMemo, useCallback } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { useRequestCreationService } from "@/features/request/hooks/useRequestCreationService";

export const useChangeRoleHandling = () => {
  const { user } = useUser();
  const { requestRoleChange } = useRequestCreationService(false);
  const { success, error } = useRequestToast();
  const { loading: isSubmitting, setLoading: setIsSubmitting } =
    useLoading(false);

  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [justification, setJustification] = useState("");
  const [requestSent, setRequestSent] = useState(false);

  const emailIsInstitutional = useMemo(
    () => (user?.email ? isInstitutionalEmail(user.email) : false),
    [user?.email],
  );

  const canRequestChange = useMemo(() => {
    if (!user) return false;
    return (
      (user.role === "avaliador" && emailIsInstitutional) ||
      user.role === "gerente"
    );
  }, [user, emailIsInstitutional]);

  const canChangeDirectly = user?.role === "administrador";

  const availableRoles = useMemo((): NonNullable<UserRole>[] => {
    if (!user) return [];
    if (user.role === "administrador") return ["avaliador", "gerente"];
    if (user.role === "gerente") return ["administrador"];
    if (emailIsInstitutional) return ["gerente", "administrador"];
    return [];
  }, [user, emailIsInstitutional]);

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
    emailIsInstitutional,
    user,
  };
};
