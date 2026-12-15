import React, { useMemo, useState } from "react";
import { LuAward, LuSave } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import PillSelectGroup from "@/shared/components/controls/toggle/group/PillSelectGroup";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { nameKey } from "@/shared/utils/string/nameKey";
import { useSaveAward } from "@/features/awards/services/awards.api";
import { AWARD_ICONS, AWARD_ICON_KEYS } from "@/features/awards/constants/awardIcons";
import {
  candidateState,
  toAwardFormValues,
  toAwardPayload,
  toggleCandidate,
  validateAwardForm,
  type AwardCandidateState,
} from "@/features/awards/helpers/awardForm";
import type { Award, AwardOwner, AwardRuleType, AwardsList } from "@/features/awards/types/award.types";
import styles from "./AwardFormFloatingPanel.module.scss";

interface AwardFormFloatingPanelProps {
  owner: AwardOwner;
  list: AwardsList;
  /** `null` = nova premiação. */
  award: Award | null;
  isOpen: boolean;
  onClose: () => void;
}

const RULE_OPTIONS: { value: AwardRuleType; label: string; description: string }[] = [
  { value: "manual", label: "Escolher os projetos", description: "Você marca quem recebe" },
  { value: "minGrade", label: "Nota mínima", description: "Entra quem atingir a nota" },
];

const STATE_HINT: Record<AwardCandidateState, string | null> = {
  rule: "Pela nota mínima",
  manual: "Adicionado à mão",
  excluded: "Tirado da regra",
  out: null,
};

const formatScore = (value: number) => value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

// Corpo como filho do BaseFloatingPanel: remonta a cada abertura, então o formulário começa do que está salvo.
const AwardFormBody: React.FC<Omit<AwardFormFloatingPanelProps, "isOpen">> = ({ owner, list, award, onClose }) => {
  const { maxScore, candidates, disciplines } = list;
  const [values, setValues] = useState(() => toAwardFormValues(award, maxScore));
  const [search, setSearch] = useState("");
  const saveMutation = useSaveAward(owner);
  const { success, error } = useRequestToast();
  const set = (patch: Partial<typeof values>) => setValues((current) => ({ ...current, ...patch }));

  const payload = toAwardPayload(values, maxScore);
  const states = new Map(candidates.map((candidate) => [candidate.projectId, candidateState(payload, candidate)]));
  const winnersCount = Array.from(states.values()).filter((state) => state === "rule" || state === "manual").length;
  const gradedCount = candidates.filter((candidate) => candidate.finalPercentage !== null).length;

  const visibleCandidates = useMemo(() => {
    const term = nameKey(search);
    return term ? candidates.filter((candidate) => nameKey(candidate.name).includes(term)) : candidates;
  }, [candidates, search]);

  const submit = async () => {
    const invalid = validateAwardForm(values, maxScore);
    if (invalid) return error(invalid);
    try {
      await saveMutation.mutateAsync({ awardId: award?.id, payload });
      success(award ? "As alterações foram salvas." : "A premiação foi criada.", award ? "Premiação atualizada" : "Premiação criada");
      onClose();
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível salvar a premiação.");
    }
  };

  return (
    <>
      <FloatingPanelHeader
        title={award ? "Editar premiação" : "Nova premiação"}
        icon={LuAward}
        subtitle="Reconheça projetos sem classificar: o público vê os premiados, nunca uma posição."
        onClose={onClose}
      />
      <FloatingPanelContent>
        <div className={styles.body}>
          <ContentSection title="Informações" description="Nome, descrição e ícone da premiação.">
            <div className={styles.fields}>
              <FormInputField
                id="award-name"
                title="Nome"
                showTitle
                required
                placeholder="Ex.: Destaque em inovação"
                value={values.name}
                onChange={(e) => set({ name: e.target.value })}
                maxLength={80}
                theme="default"
                showErrorBalloon={false}
              />
              <FormTextAreaField
                id="award-description"
                label="Descrição"
                showTitle
                placeholder="O que esta premiação reconhece (opcional)"
                value={values.description}
                onChange={(e) => set({ description: e.target.value })}
                rows={2}
                maxLength={500}
                showCharCount
                theme="default"
              />
              <PillSelectGroup
                name="Ícone"
                size="sm"
                value={values.icon}
                onChange={(icon) => set({ icon })}
                options={AWARD_ICON_KEYS.map((key) => {
                  const Icon = AWARD_ICONS[key].icon;
                  return { value: key, label: AWARD_ICONS[key].label, icon: <Icon size={14} /> };
                })}
              />
            </div>
          </ContentSection>

          <ContentSection
            title="Quem recebe"
            description={
              gradedCount === 0
                ? "Nenhum projeto tem nota: escolha os projetos à mão."
                : "Pela nota mínima e/ou escolhendo à mão. Você pode tirar da regra quem não deve receber."
            }
          >
            <div className={styles.fields}>
              <PillSelectGroup name="Como escolher" value={values.ruleType} onChange={(ruleType) => set({ ruleType })} options={RULE_OPTIONS} />
              {values.ruleType === "minGrade" && (
                <>
                  <FormInputField
                    id="award-min-score"
                    title={`Nota mínima (0 a ${maxScore})`}
                    showTitle
                    required
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={maxScore}
                    step="any"
                    placeholder={`Ex.: ${maxScore === 100 ? 80 : 8}`}
                    value={values.minScore}
                    onChange={(e) => set({ minScore: e.target.value })}
                    theme="default"
                    showErrorBalloon={false}
                  />
                  {disciplines.length > 0 && (
                    <div className={styles.group}>
                      <span className={styles.groupLabel}>Só destas disciplinas (opcional)</span>
                      <PillSelectGroup
                        name="Disciplinas"
                        size="sm"
                        multiple
                        values={values.disciplineIds}
                        onChangeMultiple={(disciplineIds) => set({ disciplineIds })}
                        options={disciplines.map((discipline) => ({ value: discipline.id, label: discipline.name }))}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </ContentSection>

          <ContentSection
            title="Projetos premiados"
            description={`${winnersCount} de ${candidates.length} ${candidates.length === 1 ? "projeto" : "projetos"} — em ordem alfabética.`}
          >
            <div className={styles.fields}>
              {candidates.length > 6 && (
                <FormInputField
                  id="award-project-search"
                  placeholder="Buscar projeto"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  theme="default"
                  showErrorBalloon={false}
                />
              )}
              {candidates.length === 0 ? (
                <p className={styles.muted}>Ainda não há projetos para premiar.</p>
              ) : (
                <div className={styles.candidates}>
                  {visibleCandidates.map((candidate) => {
                    const state = states.get(candidate.projectId) ?? "out";
                    const grade = candidate.score === null ? "Sem nota" : `Nota ${formatScore(candidate.score)} / ${maxScore}`;
                    return (
                      <CheckboxRow
                        key={candidate.projectId}
                        id={`award-candidate-${candidate.projectId}`}
                        label={candidate.name}
                        hint={[grade, STATE_HINT[state]].filter(Boolean).join(" · ")}
                        checked={state === "rule" || state === "manual"}
                        onChange={() => setValues((current) => toggleCandidate(current, payload, candidate))}
                        avatarUrl={candidate.image ?? undefined}
                        avatarFallbackIcon={LuAward}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </ContentSection>
        </div>
      </FloatingPanelContent>
      <FloatingPanelFooter>
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button leftIcon={LuSave} onClick={submit} loading={saveMutation.isPending}>
          {award ? "Salvar alterações" : "Criar premiação"}
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

const AwardFormFloatingPanel: React.FC<AwardFormFloatingPanelProps> = ({ isOpen, onClose, ...rest }) => (
  <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="md">
    <AwardFormBody {...rest} onClose={onClose} />
  </BaseFloatingPanel>
);

export default AwardFormFloatingPanel;
