// form.dto.types.ts
import { FormSettings } from "./form-settings.types";
import { FormThemeColor } from "./form-theme.types";

// Payload de criação de um form de evento em branco (POST events/:eventId/forms).
// theme/settings dependem de correção de model no backend (RDN Tarefa 3
// Fase B, seção 2) — mandados mesmo assim, ver nota no hook de criação.
export interface CreateEventFormDto {
  title: string;
  description?: string;
  theme?: { color: FormThemeColor };
  settings?: Partial<FormSettings>;
}

export type UpdateEventFormDto = Partial<CreateEventFormDto>;

// POST events/:eventId/forms/apply-template
export interface CreateEventFormFromTemplateDto {
  templateId: string;
  title?: string; // override opcional do título vindo do template
}

// POST forms — cria form avulso type:"single", fora de qualquer evento
// (painel global "Criar Formulário", RDN-3G)
export interface CreateStandaloneFormDto {
  title: string;
  description?: string;
  theme?: { color: FormThemeColor };
  settings?: Partial<FormSettings>;
}

export type UpdateStandaloneFormDto = Partial<CreateStandaloneFormDto>;

// POST forms/from-template/:templateId — templateId vai na URL, não no body
export interface CreateStandaloneFormFromTemplateDto {
  title?: string;
}

// POST events/:eventId/forms/from-own — 3ª opção do dropdown de criação em
// Edit Event ("A partir dos meus formulários")
export interface CreateEventFormFromOwnDto {
  sourceFormId: string;
}

// POST forms/:id/attach-to-events — vínculo em lote a evento(s)
export interface AttachFormToEventsDto {
  eventIds: string[];
}
