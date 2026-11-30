/**
 * Valor atual de `defaultQuestionsRequired` (Configurações Globais do builder), guardado fora do state reativo.
 * `FormGlobalSettingsProvider` escreve aqui quando a configuração muda e `content.slice.ts` lê ao criar
 * questão, sem precisar passar o valor por cada action de criação chamada de vários pontos da UI.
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
