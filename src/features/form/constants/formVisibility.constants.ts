import { IconType } from "react-icons";
import { LuGlobe, LuLock, LuLink } from "react-icons/lu";
import { FormVisibility } from "@/features/form/types/form-settings.types";

// Label/variant/ícone de visibilidade — mesmo padrão de FORM_STATUS_* em
// formOverview.constants.ts, reaproveitado pelo card e pelos badges (RDN-3G)
export const FORM_VISIBILITY_LABEL: Record<FormVisibility, string> = {
  public: "Público",
  unlisted: "Não listado",
  private: "Privado",
};

export const FORM_VISIBILITY_DESCRIPTION: Record<FormVisibility, string> = {
  public: "Qualquer pessoa pode visualizar e aparece listado em \"Todos\".",
  unlisted: "Qualquer pessoa com o link pode visualizar, mas não aparece listado.",
  private: "Só você pode acessar este formulário.",
};

export const FORM_VISIBILITY_VARIANT: Record<FormVisibility, "success" | "warning" | "neutral"> = {
  public: "success",
  unlisted: "warning",
  private: "neutral",
};

export const FORM_VISIBILITY_ICON: Record<FormVisibility, IconType> = {
  public: LuGlobe,
  unlisted: LuLink,
  private: LuLock,
};

export interface FormVisibilityOption {
  value: FormVisibility;
  label: string;
  description: string;
}

export const formVisibilityOptions: FormVisibilityOption[] = [
  { value: "private", label: FORM_VISIBILITY_LABEL.private, description: FORM_VISIBILITY_DESCRIPTION.private },
  { value: "unlisted", label: FORM_VISIBILITY_LABEL.unlisted, description: FORM_VISIBILITY_DESCRIPTION.unlisted },
  { value: "public", label: FORM_VISIBILITY_LABEL.public, description: FORM_VISIBILITY_DESCRIPTION.public },
];
