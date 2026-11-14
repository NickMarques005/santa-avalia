import React from "react";
import TextField from "@mui/material/TextField";
import { LuSave } from "react-icons/lu";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { usePresentationRulesDraft } from "./hooks/usePresentationRulesDraft";
import { COMMENT_OPTIONS, FORM_WEIGHT_RANGE, MAX_GRADE_PRESETS, MAX_GRADE_RANGE, MODE_OPTIONS, TIMER_MINUTES_RANGE } from "./constants";
import type { CommentChoice, EvaluationMode, PresentationSettingsRulesSectionProps } from "./types";
import styles from "./PresentationSettingsRulesSection.module.scss";

// Regras da apresentação: revisar após enviar, nota de corte, peso por formulário e comentário geral.
// Modo de avaliação só antes de iniciar; tempo por projeto até encerrar. Encerrada: só a nota de corte muda.
const PresentationSettingsRulesSection: React.FC<PresentationSettingsRulesSectionProps> = ({
  presentation,
  projects,
  canManage,
  className,
}) => {
  const isDraft = presentation.status === "draft";
  const canEdit = canManage && presentation.status !== "finished";
  const { draft, patch, forms, percentOf, maxGrade, hasChanges, save, isSaving } = usePresentationRulesDraft(presentation, projects);
  const canEditScale = canManage && isDraft;

  return (
    <CustomWrapper fullHeight={false} className={className}>
      <ContentSection title="Regras da apresentação" description="Como as avaliações funcionam e como a nota final é calculada.">
        <FormControlRow
          id="presentation-mode"
          label="Modo de avaliação"
          description={
            isDraft
              ? "Livre: todos os projetos ficam abertos para avaliar a qualquer momento. Um projeto por vez: quem gerencia libera o projeto que está se apresentando; os que já se apresentaram continuam abertos."
              : "Definido antes de iniciar — não muda com a apresentação em andamento."
          }
          control={
            <SelectDropdown
              options={MODE_OPTIONS}
              selected={draft.mode}
              onChange={(value) => value && patch({ mode: value as EvaluationMode })}
              placeholder="Livre"
              disabled={!canManage || !isDraft}
            />
          }
          compact
          hasDivider
        />

        <FormControlRow
          id="presentation-timer"
          label="Tempo por projeto"
          description="Cada projeto ganha um cronômetro com esse tempo, iniciado e pausado por quem avalia ou por quem gerencia. No modo livre, vários podem correr juntos. Ao esgotar, só avisa — a avaliação continua aberta. Em branco, sem cronômetro."
          control={
            <TextField
              value={draft.timerMinutes}
              onChange={(event) => patch({ timerMinutes: event.target.value })}
              type="number"
              size="small"
              placeholder="Sem tempo"
              disabled={!canEdit}
              inputProps={{ ...TIMER_MINUTES_RANGE, step: 1 }}
              InputProps={{ endAdornment: <span className={styles.unit}>min</span> }}
              style={{ width: 140 }}
              aria-label="Tempo por projeto, em minutos"
            />
          }
          compact
          hasDivider
        />

        <FormControlRow
          id="presentation-revise"
          label="Revisar a avaliação depois de enviar"
          description="O avaliador pode corrigir e reenviar a avaliação até a apresentação encerrar. A nota enviada continua valendo até o novo envio."
          control={
            <MuiSwitchButton
              checked={draft.allowEditAfterSubmit}
              onChange={(_, checked) => patch({ allowEditAfterSubmit: checked })}
              disabled={!canEdit}
              size="small"
              aria-label="Revisar a avaliação depois de enviar"
            />
          }
          compact
          hasDivider
        />

        <FormControlRow
          id="presentation-max-grade"
          label="Nota máxima"
          description={
            isDraft
              ? "Escala da nota final, do ranking e da nota de corte (ex.: 10 ou 100)."
              : "Definida antes de iniciar — não muda com a apresentação em andamento."
          }
          control={
            <div className={styles.maxGrade}>
              {MAX_GRADE_PRESETS.map((preset) => (
                <Button
                  key={preset}
                  size="xs"
                  variant={draft.maxGrade === String(preset) ? "glass" : "outline"}
                  scheme="neutral"
                  disabled={!canEditScale}
                  onClick={() => patch({ maxGrade: String(preset) })}
                >
                  {preset}
                </Button>
              ))}
              <TextField
                value={draft.maxGrade}
                onChange={(event) => patch({ maxGrade: event.target.value })}
                type="number"
                size="small"
                disabled={!canEditScale}
                inputProps={{ ...MAX_GRADE_RANGE, step: 1 }}
                style={{ width: 100 }}
                aria-label="Nota máxima"
              />
            </div>
          }
          compact
          hasDivider
        />

        <FormControlRow
          id="presentation-sync-form-grades"
          label="Padronizar notas dos formulários"
          description="Todos os formulários usam a nota máxima e a nota de corte da apresentação (o avaliador vê a mesma escala do resultado). Desligado, cada formulário mantém a própria escala e média, e a nota é convertida para a escala da apresentação no resultado."
          control={
            <MuiSwitchButton
              checked={draft.syncFormGrades}
              onChange={(_, checked) => patch({ syncFormGrades: checked })}
              disabled={!canEditScale}
              size="small"
              aria-label="Padronizar notas dos formulários"
            />
          }
          compact
          hasDivider
        />

        <FormControlRow
          id="presentation-passing-grade"
          label="Nota de corte"
          description={`Com nota de corte, o resultado mostra Aprovado ou Reprovado em cada projeto. Maior que 0 e menor que a nota máxima (${maxGrade}). Em branco, sem corte. Pode mudar mesmo depois de encerrar.`}
          control={
            <TextField
              value={draft.passingGrade}
              onChange={(event) => patch({ passingGrade: event.target.value })}
              type="number"
              size="small"
              placeholder="Sem corte"
              disabled={!canManage}
              inputProps={{ min: 0, max: maxGrade, step: maxGrade <= 10 ? 0.5 : 1 }}
              style={{ width: 120 }}
              aria-label="Nota de corte"
            />
          }
          compact
          hasDivider
        />

        <FormControlRow
          id="presentation-weights"
          label="Peso por formulário"
          description="Desligado, a nota do projeto é a média simples entre os formulários. Ligado, cada formulário pesa o que você definir; formulário sem nota sai da conta e os outros se ajustam."
          control={
            <MuiSwitchButton
              checked={draft.weightsEnabled}
              onChange={(_, checked) => patch({ weightsEnabled: checked })}
              disabled={!canEdit || forms.length < 2}
              size="small"
              aria-label="Peso por formulário"
            />
          }
          compact
          hasDivider={!draft.weightsEnabled}
        />
        {forms.length < 2 && <span className={styles.hint}>Os pesos ficam disponíveis com dois ou mais formulários vinculados.</span>}
        {draft.weightsEnabled && (
          <ul className={styles.weights}>
            {forms.map((form) => (
              <li key={form.id} className={styles.weightRow}>
                <span className={styles.weightName}>{form.title}</span>
                <TextField
                  value={draft.weights[form.id] ?? ""}
                  onChange={(event) => patch({ weights: { ...draft.weights, [form.id]: event.target.value } })}
                  type="number"
                  size="small"
                  placeholder="0"
                  disabled={!canEdit}
                  inputProps={FORM_WEIGHT_RANGE}
                  style={{ width: 90 }}
                  aria-label={`Peso de ${form.title}`}
                />
                <span className={styles.weightPercent}>{percentOf(form.id)}%</span>
              </li>
            ))}
            <li className={styles.hint}>Vincular um formulário novo volta os pesos para a média simples.</li>
          </ul>
        )}

        <FormControlRow
          id="presentation-general-comment"
          label="Comentário geral"
          description="Campo de comentário livre no fim da avaliação. Definido aqui, vale para todos os formulários da apresentação."
          control={
            <SelectDropdown
              options={COMMENT_OPTIONS}
              selected={draft.generalComment}
              onChange={(value) => value && patch({ generalComment: value as CommentChoice })}
              placeholder="Conforme cada formulário"
              disabled={!canEdit}
            />
          }
          compact
        />

        {canManage && (
          <div className={styles.footer}>
            <Button leftIcon={LuSave} disabled={!hasChanges} loading={isSaving} onClick={save}>
              Salvar regras
            </Button>
          </div>
        )}
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationSettingsRulesSection;
