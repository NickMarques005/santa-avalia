import { useUser } from "@/app/contexts/global/user/UserContext";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { isInstitutionalEmail } from "@/shared/utils/email/isInstitucionalEmail";
import { useState } from "react";
import { useMemo } from "react";

export const useChangeRoleHandling = () => {
  const { user } = useUser();

  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [justification, setJustification] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  const emailIsInstitutional = useMemo(() => {
    return user?.email ? isInstitutionalEmail(user.email) : false;
  }, [user?.email]);

  const canRequestChange = useMemo(() => {
    if (!user) return false;
    return (user.role === "avaliador" && emailIsInstitutional) || user.role === "gerente";
  }, [user, emailIsInstitutional]);

  const canChangeDirectly = user?.role === "administrador";

  const availableRoles = useMemo(() => {
    if (!user) return [];

    if (user.role === "administrador") return ["avaliador", "gerente"];
    if (user.role === "gerente") return ["administrador"];
    if (emailIsInstitutional) return ["gerente", "administrador"];
    return [];
  }, [user, emailIsInstitutional]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole || !user) return;

    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000)); // simulação
    setRequestSent(true);
    setIsSubmitting(false);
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
