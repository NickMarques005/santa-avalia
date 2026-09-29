import { ReactNode } from "react";
import { IconType } from "react-icons";
import type { CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";
import type { FormBuilderSettingsTargetType } from "@/features/form-builder/hooks/settings/useFormBuilderSettingsCollaboration";
import { CustomWrapperVariant } from "@/shared/components/composition/wrapper/CustomWrapper/types";

export interface SettingsSectionHeader {
  id: string;
  title: string;
  description?: string;
  icon?: IconType;
}

export interface SettingsSectionComponentProps {
  section: SettingsSectionHeader;
  /** Conteúdo à direita do título/descrição no header (ex: link "Ver todas"). */
  headerRight?: ReactNode;
  presenceEntries?: CollaborationEntry<FormBuilderSettingsTargetType>[];
  onFocusSection?: () => void;
  onBlurSection?: () => void;
  children: ReactNode;
  wrapperVariant?: CustomWrapperVariant;
}
