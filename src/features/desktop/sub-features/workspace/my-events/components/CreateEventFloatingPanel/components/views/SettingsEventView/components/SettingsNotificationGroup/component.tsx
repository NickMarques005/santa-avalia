import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormGroup from "@/shared/components/form/FormGroup";
import FormControlRow from "@/shared/components/form/FormControlRow";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { MdNotifications } from "react-icons/md";
import TextField from "@mui/material/TextField";

const SettingNotificationGroup: React.FC = () => {
  const { control } = useFormContext<CreateEventFormValues>();

  return (
    <FormGroup
      title="Notificações"
      groupIcon={<MdNotifications size={20} />}
    >
      {/* Notify Roles */}
      <Controller
        control={control}
        name="settings.notifications.notifyRoles"
        defaultValue={[]}
        render={({ field }) => (
          <FormControlRow
            id="settings.notifications.notifyRoles"
            label="Cargos que recebem notificações"
            description="Informe os cargos (roles) que devem ser notificados sobre mudanças no evento."
            control={
              <TextField
                value={field.value?.join(", ") ?? ""}
                onChange={(e) =>
                  field.onChange(
                    e.target.value
                      .split(",")
                      .map((v) => v.trim())
                      .filter(Boolean)
                  )
                }
                size="small"
                placeholder="Ex.: admin, manager, student"
                style={{ width: 300 }}
                aria-label="Cargos para notificações"
              />
            }
          />
        )}
      />
    </FormGroup>
  );
};

export default SettingNotificationGroup;