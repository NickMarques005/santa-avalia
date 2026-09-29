import React from "react";
import clsx from "clsx";
import styles from "./SaveAndVersionStatus.module.scss";
import AutoSaveIndicatorBadge from "@/shared/components/primitives/badge/AutoSaveIndicatorBadge";
import VersionCreatedBadge from "@/shared/components/primitives/badge/VersionCreatedBadge";
import { useFormBuilderVersionStatus } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import type { AutoSaveIndicatorBadgeProps } from "@/shared/components/primitives/badge/AutoSaveIndicatorBadge/types";

/**
 * Wrapper que renderiza o badge de Salvando/Salvo lado a lado com o
 * indicador de "Nova versão criada" (`useFormBuilderVersionStatus`) — mesmo
 * split responsivo de onde já era usado só o `AutoSaveIndicatorBadge`
 * (inline no header em telas largas, flutuante no canvas em `isLaptopDown`,
 * ver `FormBuilderWorkspaceHeader`/`BuilderFloatingSaveBadge`).
 */
const SaveAndVersionStatus: React.FC<AutoSaveIndicatorBadgeProps> = ({
  status,
  lastSavedAt,
  className,
  showTimestamp,
  compact,
}) => {
  const { visible: versionBadgeVisible } = useFormBuilderVersionStatus();

  return (
    <div className={clsx(styles.wrapper, className)}>
      <AutoSaveIndicatorBadge
        status={status}
        lastSavedAt={lastSavedAt}
        showTimestamp={showTimestamp}
        compact={compact}
      />
      <VersionCreatedBadge visible={versionBadgeVisible} compact={compact} />
    </div>
  );
};

export default SaveAndVersionStatus;
