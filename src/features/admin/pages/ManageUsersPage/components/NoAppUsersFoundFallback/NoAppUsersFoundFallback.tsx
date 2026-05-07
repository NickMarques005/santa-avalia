// src/shared/components/fallback/NoAppUsersFoundFallback.tsx
import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FaUsersSlash } from "react-icons/fa6";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { userHasManagementPermission } from "@/shared/utils/permissions/userPermissions";
import images from "@/shared/utils/ui/images/images";
import { NoAppUsersFoundFallbackProps } from "./types";

const NoAppUsersFoundFallback: React.FC<NoAppUsersFoundFallbackProps> = ({
  className,
  isFilterActive = false,
  description,
  cta,
}) => {
  const { user } = useUser();
  const isManagementUser = userHasManagementPermission(user);

  const filterDescription = "Nenhum usuário corresponde aos filtros aplicados.";

  const managementDescription =
    "Como administrador, você pode convidar novos usuários e revisar convites pendentes.";

  const chosenDescription =
    description ??
    (isFilterActive
      ? filterDescription
      : isManagementUser
        ? managementDescription
        : "");

  const illustration =
    images?.state_images?.illustrations?.small_no_users_found ?? undefined;

  return (
    <EmptyStateFallback
      className={className}
      icon={<FaUsersSlash size={28} aria-hidden="true" />}
      title="Nenhum usuário encontrado"
      description={chosenDescription}
      illustrationSrc={illustration}
      size="small"
      variant="default"
      centered={true}
      cta={cta}
    />
  );
};

export default NoAppUsersFoundFallback;
