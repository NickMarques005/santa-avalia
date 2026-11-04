import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { EventSettings } from "@/features/events/types/event.settings.types";
import { useCurrentEventPhase } from "@/features/events/hooks/useCurrentEventPhase";

export const SettingEvaluationAnonymous: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="evaluation.anonymous"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="evaluation.anonymous"
          label="Avaliações anônimas"
          description="Ocultar identidade dos avaliadores nos resultados."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Avaliações anônimas"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingEvaluationFeedbackPublic: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="evaluation.feedbackVisibleToPublic"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="evaluation.feedbackVisibleToPublic"
          label="Feedback público"
          description="Permitir que todos os usuários vejam feedbacks das avaliações."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Feedback visível ao público"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingEvaluationMultipleRounds: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  // Quantas rodadas cada projeto teve é histórico depois do fim do evento — o backend também recusa a mudança.
  const { isClosed } = useCurrentEventPhase();
  return (
    <Controller
      control={control}
      name="evaluation.multipleRounds"
      defaultValue={1}
      render={({ field }) => (
        <FormControlRow
          id="evaluation.multipleRounds"
          label="Rodadas de avaliação"
          description={
            isClosed
              ? "Bloqueado: o evento terminou, então o número de rodadas não pode mais ser alterado."
              : "Número de rodadas de avaliação permitidas para cada projeto."
          }
          control={
            <TextField
              value={field.value ?? 1}
              onChange={(e) =>
                field.onChange(e.target.value ? Number(e.target.value) : 1)
              }
              type="number"
              size="small"
              placeholder="Ex.: 2"
              disabled={isClosed}
              inputProps={{ min: 1, max: 10 }}
              style={{ width: 140 }}
              aria-label="Rodadas de avaliação"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingEvaluationResultsVisible: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="evaluation.resultsVisibleToEvaluators"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="evaluation.resultsVisibleToEvaluators"
          label="Resultado visível aos avaliadores"
          description="Depois que o evento terminar, cada avaliador vê a nota e a posição dos projetos que avaliou. As notas dos outros avaliadores continuam só com a organização."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Resultado visível aos avaliadores"
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

const CONSOLIDATION_OPTIONS = [
  { value: "simpleMean", label: "Média simples" },
  { value: "weightedMean", label: "Média ponderada" },
];

// Mudar a regra depois de publicar alteraria a nota de quem já foi avaliado — o backend também recusa.
const CONSOLIDATION_LOCKED_TEXT =
  "Bloqueado: o evento está publicado, e mudar o cálculo alteraria a nota de quem já foi avaliado. Para alterar, despublique o evento.";

export const SettingEvaluationConsolidationMethod: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  const { currentEvent } = useCurrentEditEvent();
  const locked = currentEvent?.event?.isPublished === true;
  return (
    <Controller
      control={control}
      name="evaluation.consolidationMethod"
      render={({ field }) => (
        <FormControlRow
          id="evaluation.consolidationMethod"
          label="Cálculo da nota consolidada"
          description={
            locked
              ? CONSOLIDATION_LOCKED_TEXT
              : "Como as notas dos avaliadores viram a nota do projeto. A média ponderada usa o peso definido para cada avaliador em cada vínculo."
          }
          control={
            <SelectDropdown
              options={CONSOLIDATION_OPTIONS}
              selected={field.value ?? "simpleMean"}
              onChange={(selected) => field.onChange(selected)}
              placeholder="Selecione"
              context="floating-panel"
              disabled={locked}
            />
          }
          compact
          hasDivider
        />
      )}
    />
  );
};

export const SettingEvaluationOutlierThreshold: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  const { currentEvent } = useCurrentEditEvent();
  const locked = currentEvent?.event?.isPublished === true;
  return (
    <Controller
      control={control}
      name="evaluation.outlierThresholdPoints"
      render={({ field }) => (
        <FormControlRow
          id="evaluation.outlierThresholdPoints"
          label="Limite para avaliação discrepante"
          description={
            locked
              ? CONSOLIDATION_LOCKED_TEXT
              : "Sinaliza a avaliação que se afasta da nota consolidada em pelo menos esta quantidade de pontos (na escala do formulário). Precisa de 3 ou mais avaliações. Em branco = desligado."
          }
          control={
            <TextField
              value={field.value ?? ""}
              onChange={(event) => field.onChange(event.target.value === "" ? null : Number(event.target.value))}
              type="number"
              size="small"
              placeholder="Desligado"
              disabled={locked}
              inputProps={{ min: 0.1, step: 0.5 }}
              style={{ width: 140 }}
              aria-label="Limite para avaliação discrepante"
            />
          }
          compact
        />
      )}
    />
  );
};
