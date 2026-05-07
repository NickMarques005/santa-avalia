import React, { useMemo } from "react";
import { useForm, FormProvider, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EditEventSettingsContextValue, EditEventSettingsProviderProps } from "./types";
import { FullEventSettingsSchemaType, fullEventSettingsSchema } from "@/shared/constants/validations/event/edit/editEventSchema";
import { EditEventSettingsContext } from "./EditEventSettingsContext";

export const EditEventSettingsProvider: React.FC<EditEventSettingsProviderProps> = ({
  initialSettings = {},
  children,
}) => {
  const methods = useForm<FullEventSettingsSchemaType>({
    defaultValues: {
      visibility: "public",
      roles: {},
      chat: {
        enabled: false,
        retentionDays: null,
        moderationEnabled: false,
      },
      registration: {
        enabled: false,
        requireApproval: true,
        maxParticipants: null,
        registrationDeadline: null,
      },
      notifications: {
        emailOnRegistration: false,
        emailOnProjectSubmission: false,
        notifyRoles: [],
        pushEnabled: false,
        digestFrequency: "immediate",
      },
      analytics: {
        enabled: false,
      },
      evaluation: {
        anonymous: false,
        multipleRounds: 1,
        feedbackVisibleToPublic: false,
      },
      submissions: {
        allowEditsAfterDeadline: false,
      },
      formBuilder: {
        requiredFields: [],
        allowEditsAfterSubmit: false,
        maxCollaboratorsPerBuild: null,
      },
      feedback: {
        enabled: false,
        resultsVisibleToAllEvaluators: false,
        allowPublicComments: false,
        anonymousFeedback: false,
      },
      collaboration: {
        presenceEnabled: false,
        showCursors: false,
      },
      security: {
        auditLogEnabled: false,
        dataExportEnabled: false,
      },
      ...initialSettings,
    },
    mode: "onChange",
    reValidateMode: "onChange",
    resolver: zodResolver(fullEventSettingsSchema)  as unknown as Resolver<FullEventSettingsSchemaType>,
  });

  const value = useMemo<EditEventSettingsContextValue>(
    () => ({
      methods,
    }),
    [methods]
  );

  return (
    <EditEventSettingsContext.Provider value={value}>
      <FormProvider {...methods}>{children}</FormProvider>
    </EditEventSettingsContext.Provider>
  );
};

