import React from "react";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { EventPermissionGateProps } from "./types";

// Gate declarativo de permissões pra qualquer componente dentro da rota de
// edição de evento (dentro de CurrentEditEventProvider). Resolve as
// permissões do evento atual sozinho — quem usa não precisa receber
// canEditEvent/canManageMembers/etc. como prop, evitando prop-drilling
// repetido pelos componentes da rota.
const EventPermissionGate: React.FC<EventPermissionGateProps> = ({
  children,
  require,
  anyOf,
  fallback = null,
}) => {
  const { currentEvent } = useCurrentEditEvent();
  const permissions = useEventManagementPermissions(currentEvent?.event);

  const requireList = require ? (Array.isArray(require) ? require : [require]) : [];
  const passesRequire = requireList.every((key) => permissions[key]);
  const passesAnyOf = !anyOf || anyOf.length === 0 || anyOf.some((key) => permissions[key]);

  if (!passesRequire || !passesAnyOf) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export default EventPermissionGate;
