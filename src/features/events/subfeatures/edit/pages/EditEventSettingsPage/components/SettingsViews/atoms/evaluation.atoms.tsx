import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { EventSettings } from "@/shared/types/event/event.settings.types";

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
          description="Ocultar quem avalia nos resultados e, no evento ao vivo, das listas de avaliação de quem não gerencia (cada avaliador vê só as próprias)."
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
          label="Avaliações públicas"
          description="Notas individuais, comentários gerais e quem avaliou (se não for anônimo) ficam visíveis a qualquer visitante depois de publicar os resultados. Desligado: só os autores do projeto e a organização."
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

export const SettingEvaluationGradesPublic: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="evaluation.showGradesToPublic"
      defaultValue={false}
      render={({ field }) => (
        <FormControlRow
          id="evaluation.showGradesToPublic"
          label="Mostrar a nota dos projetos ao divulgar"
          description="Depois de publicar os resultados, qualquer visitante vê a nota de cada projeto. Desligado: só os autores do projeto e a organização veem a nota; o público vê apenas a premiação."
          control={
            <MuiSwitchButton
              id={field.name}
              name={field.name}
              checked={!!field.value}
              onChange={(_, checked) => field.onChange(checked)}
              size="small"
              aria-label="Mostrar a nota dos projetos ao divulgar"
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
          description="Depois que o evento terminar, cada avaliador vê a nota dos projetos que avaliou. As notas dos outros avaliadores continuam só com a organização."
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

const RESULT_SCALE_OPTIONS = [
  { value: "auto", label: "Automática" },
  { value: "10", label: "0 a 10" },
  { value: "100", label: "0 a 100" },
];

// Só exibição: ordem por nota e regra da premiação usam sempre o percentual. Livre a qualquer momento — os resultados passam para a escala nova.
export const SettingEvaluationResultScale: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="evaluation.resultMaxScore"
      render={({ field }) => (
        <FormControlRow
          id="evaluation.resultMaxScore"
          label="Escala da nota final"
          description="Em que escala a nota dos projetos aparece no pós-evento, na área pública e nos relatórios. A nota mínima da premiação é sempre comparada pelo percentual, então formulários com notas máximas diferentes pesam igual. Automática: a escala dos formulários, quando todos usam a mesma; se forem diferentes, 0 a 10."
          control={
            <SelectDropdown
              options={RESULT_SCALE_OPTIONS}
              selected={field.value ? String(field.value) : "auto"}
              onChange={(selected) => field.onChange(selected === "auto" ? null : Number(selected))}
              placeholder="Selecione"
              context="floating-panel"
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

// Livre a qualquer momento (inclusive com o evento no ar): só liga/desliga o cronômetro na tela de avaliar.
export const SettingEvaluationTimerMinutes: React.FC = () => {
  const { control } = useFormContext<EventSettings>();
  return (
    <Controller
      control={control}
      name="evaluation.evaluationTimerMinutes"
      render={({ field }) => (
        <FormControlRow
          id="evaluation.evaluationTimerMinutes"
          label="Tempo por avaliação"
          description="Liga um cronômetro na tela de avaliar: o avaliador inicia quando começar e vê quanto falta. Passar do tempo só sinaliza (segue contando o excedente) — nada trava. Em branco = desligado."
          control={
            <TextField
              value={field.value ?? ""}
              onChange={(event) =>
                field.onChange(event.target.value === "" ? null : Math.max(1, Math.min(180, Math.round(Number(event.target.value)))))
              }
              type="number"
              size="small"
              placeholder="Desligado"
              inputProps={{ min: 1, max: 180, step: 1 }}
              InputProps={{ endAdornment: <span style={{ fontSize: 12, color: "#6b7280" }}>min</span> }}
              style={{ width: 140 }}
              aria-label="Tempo por avaliação, em minutos"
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
