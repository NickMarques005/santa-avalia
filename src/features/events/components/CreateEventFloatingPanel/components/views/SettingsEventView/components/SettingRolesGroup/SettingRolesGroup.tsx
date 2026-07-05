import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { FaLock } from "react-icons/fa6";
import EventPermissionPresetSelect from "@/features/events/components/EventPermissionRoleSelect";
import styles from "./SettingRolesGroup.module.scss";

const SettingRolesGroupCreation: React.FC = () => {
  const { control } = useFormContext<CreateEventFormValues>();

  return (
    <ContentGroup
      title="Permissões"
      groupIcon={<FaLock size={18} />}
      description="Defina como os diferentes cargos interagem com o evento. Pode ser ajustado nas configurações após a criação."
    >
      <Controller
        control={control}
        name="settings.permissionPreset"
        defaultValue="default"
        render={({ field }) => (
          <div className={styles.container}>
            <EventPermissionPresetSelect
              value={field.value}
              onChange={field.onChange}
            />
          </div>
        )}
      />
    </ContentGroup>
  );
};

export default SettingRolesGroupCreation;
