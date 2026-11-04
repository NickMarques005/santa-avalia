import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import {
  EventFormBuilderSettings,
  EventSettings,
} from "@/features/events/types/event.settings.types";

// Padrões do evento para os formulários dele. Campo em branco/"preferência pessoal" = null = vale o que cada
// editor definiu nas próprias preferências do Form Builder; preenchido = o evento vence. `null` (e não undefined)
// porque o PATCH do backend faz merge: omitir a chave não limparia o valor já salvo.

type FieldKey = keyof EventFormBuilderSettings;

const INHERIT = "inherit";
const fieldName = (key: FieldKey) => `formBuilder.${key}` as const;

interface ChoiceOption {
  value: string | boolean;
  label: string;
}

interface ChoiceRowProps {
  fieldKey: FieldKey;
  label: string;
  description: string;
  options: ChoiceOption[];
  // O que significa "sem definição" neste campo (ex.: "Preferência pessoal" ou "Padrão do formulário").
  inheritLabel?: string;
  hasDivider?: boolean;
}

const ChoiceRow: React.FC<ChoiceRowProps> = ({
  fieldKey,
  label,
  description,
  options,
  inheritLabel = "Preferência pessoal",
  hasDivider = true,
}) => {
  const { control } = useFormContext<EventSettings>();
  const dropdownOptions = [
    { value: INHERIT, label: inheritLabel },
    ...options.map((option) => ({ value: String(option.value), label: option.label })),
  ];
  return (
    <Controller
      control={control}
      name={fieldName(fieldKey)}
      render={({ field }) => (
        <FormControlRow
          id={fieldName(fieldKey)}
          label={label}
          description={description}
          control={
            <SelectDropdown
              options={dropdownOptions}
              selected={field.value == null ? INHERIT : String(field.value)}
              onChange={(selected) =>
                field.onChange(
                  selected === INHERIT
                    ? null
                    : (options.find((option) => String(option.value) === selected)?.value ?? null),
                )
              }
              placeholder={inheritLabel}
              context="floating-panel"
            />
          }
          compact
          hasDivider={hasDivider}
        />
      )}
    />
  );
};

interface InputRowProps {
  fieldKey: FieldKey;
  label: string;
  description: string;
  type: "number" | "text";
  placeholder: string;
  width: number;
  min?: number;
  max?: number;
  disabled?: boolean;
  hasDivider?: boolean;
}

const InputRow: React.FC<InputRowProps> = ({
  fieldKey,
  label,
  description,
  type,
  placeholder,
  width,
  min,
  max,
  disabled,
  hasDivider = true,
}) => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name={fieldName(fieldKey)}
      render={({ field }) => (
        <FormControlRow
          id={fieldName(fieldKey)}
          label={label}
          description={description}
          control={
            <TextField
              value={field.value ?? ""}
              onChange={(event) => {
                const raw = event.target.value;
                if (raw === "") return field.onChange(null);
                field.onChange(type === "number" ? Number(raw) : raw);
              }}
              type={type}
              size="small"
              placeholder={placeholder}
              disabled={disabled}
              inputProps={type === "number" ? { min, max } : { maxLength: max }}
              style={{ width }}
              aria-label={label}
            />
          }
          compact
          hasDivider={hasDivider}
        />
      )}
    />
  );
};

const ON_OFF: ChoiceOption[] = [
  { value: true, label: "Ativado" },
  { value: false, label: "Desativado" },
];

export const SettingFormBuilderAutoVersioning: React.FC = () => (
  <ChoiceRow
    fieldKey="autoVersioningEnabled"
    label="Versionamento automático"
    description="Define, para todos os formulários do evento, se versões são criadas sozinhas durante a edição (a cada 2h ou ao sair com edições suficientes). Versão manual e ao publicar sempre existem."
    options={ON_OFF}
  />
);

export const SettingFormBuilderQuestionsRequired: React.FC = () => (
  <ChoiceRow
    fieldKey="defaultQuestionsRequired"
    label="Perguntas obrigatórias por padrão"
    description="Perguntas novas dos formulários do evento já nascem obrigatórias (ou não), para qualquer editor."
    options={ON_OFF}
  />
);

export const SettingFormBuilderScoringMode: React.FC = () => (
  <ChoiceRow
    fieldKey="defaultScoringMode"
    label="Pontuação ao criar formulário"
    description="Valor inicial do modo de pontuação em formulários novos do evento (ainda pode ser trocado em cada um)."
    options={[
      { value: "none", label: "Sem pontuação" },
      { value: "enabled", label: "Com pontuação" },
    ]}
  />
);

export const SettingFormBuilderMaxScore: React.FC = () => (
  <InputRow
    fieldKey="defaultMaxScore"
    label="Nota máxima padrão"
    description="Escala usada em formulários novos do evento (ex.: 10, 100). Em branco = preferência pessoal."
    type="number"
    placeholder="Pessoal"
    width={140}
    min={1}
    max={1000}
  />
);

export const SettingFormBuilderSubmissionMode: React.FC = () => (
  <ChoiceRow
    fieldKey="defaultSubmissionMode"
    label="Modo de envio ao criar formulário"
    description="Se a avaliação enviada pode ser revisada, em formulários novos do evento."
    options={[
      { value: "single", label: "Única" },
      { value: "singleWithRevision", label: "Única com revisão" },
      { value: "multiple", label: "Múltiplas" },
    ]}
  />
);

export const SettingFormBuilderConfirmationMessage: React.FC = () => (
  <InputRow
    fieldKey="defaultConfirmationMessage"
    label="Mensagem de confirmação padrão"
    description="Texto exibido após o envio, em formulários novos do evento. Em branco = preferência pessoal."
    type="text"
    placeholder="Pessoal"
    width={300}
    max={500}
  />
);

export const SettingFormBuilderRequireJustification: React.FC = () => (
  <ChoiceRow
    fieldKey="requireJustificationBelowAverage"
    label="Exigir justificativa para nota abaixo da média"
    description="Em formulários novos do evento, o avaliador precisa justificar notas abaixo da média de referência."
    options={ON_OFF}
    inheritLabel="Padrão do formulário"
  />
);

export const SettingFormBuilderAverageScore: React.FC = () => {
  const { watch } = useFormContext<EventSettings>();
  return (
    <InputRow
      fieldKey="defaultAverageScore"
      label="Nota média de referência"
      description="Abaixo dela a justificativa é exigida. Em branco = metade da nota máxima."
      type="number"
      placeholder="Metade"
      width={140}
      min={0}
      max={1000}
      disabled={watch("formBuilder.requireJustificationBelowAverage") !== true}
    />
  );
};

export const SettingFormBuilderAllowGeneralComment: React.FC = () => (
  <ChoiceRow
    fieldKey="allowGeneralComment"
    label="Permitir comentário geral"
    description="Em formulários novos do evento, o avaliador vê um campo opcional para comentar o projeto ao concluir."
    options={ON_OFF}
    inheritLabel="Padrão do formulário"
  />
);

export const SettingFormBuilderShowWeights: React.FC = () => (
  <ChoiceRow
    fieldKey="showWeightsToEvaluator"
    label="Mostrar pesos ao avaliador"
    description="Em formulários novos do evento, o avaliador vê o peso de cada pergunta."
    options={ON_OFF}
    inheritLabel="Padrão do formulário"
    hasDivider={false}
  />
);
