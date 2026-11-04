/**
 * Cache module-level (fora do state reativo, mesmo padrão de
 * `persistenceMetadata`/`lastVersionCreatedAt`) do valor atual de
 * `defaultQuestionsRequired` (Configurações Globais do Form Builder) —
 * `FormGlobalSettingsProvider` (contexto React, sessão) escreve aqui sempre
 * que a configuração muda; `content.slice.ts` lê na hora de criar uma nova
 * questão, sem precisar receber o valor por parâmetro em cada action de
 * criação (`addQuestion`/`addQuestionAfter`/etc, chamadas de vários pontos
 * da UI que não têm acesso direto ao contexto de settings).
 */
let defaultQuestionsRequired = false;
// Padrão do evento (settings.formBuilder.defaultQuestionsRequired) enquanto um form de evento está aberto; vence o pessoal.
let eventDefaultQuestionsRequired: boolean | null = null;

export const setDefaultQuestionsRequiredCache = (value: boolean): void => {
  defaultQuestionsRequired = value;
};

export const setEventDefaultQuestionsRequiredOverride = (value: boolean | null): void => {
  eventDefaultQuestionsRequired = value;
};

export const getDefaultQuestionsRequiredCache = (): boolean => eventDefaultQuestionsRequired ?? defaultQuestionsRequired;
