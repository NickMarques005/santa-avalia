import React, { useMemo } from "react";
import clsx from "clsx";
import { useParams } from "react-router-dom";
import { TbFileDescription } from "react-icons/tb";
import { LuArrowRight, LuCheck, LuCircleDashed, LuClipboardCheck, LuHourglass, LuPencilLine } from "react-icons/lu";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import Button from "@/shared/components/controls/toggle/button/Button";
import ContentContainer from "@/shared/components/layout/ContentContainer";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import { AuthPaths } from "@/shared/constants/paths/authPaths";
import { buildAuthAppUrl } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { useExternalInviteOverview } from "../services/externalEvaluation.api";
import { externalTargetPath } from "../constants/externalEvaluationPaths";
import ExternalStateScreen, { ExternalLoading } from "../components/ExternalStateScreen";
import ExternalPageHeader from "../components/ExternalPageHeader";
import ExternalMediaTile from "../components/ExternalMediaTile";
import { resolveExternalError, resolveExternalIdentityState } from "../helpers/externalError.helper";
import type { ExternalInviteTarget, ExternalTargetState } from "../types/externalEvaluation.types";
import styles from "../externalEvaluation.module.scss";

const STATE_PILL: Record<ExternalTargetState, { label: string; icon: React.ElementType; className: string }> = {
  pending: { label: "Pendente", icon: LuCircleDashed, className: styles.pillPending },
  in_progress: { label: "Em andamento", icon: LuPencilLine, className: styles.pillProgress },
  completed: { label: "Enviada", icon: LuCheck, className: styles.pillDone },
};

const WAITING_PILL = { label: "Aguardando a vez", icon: LuHourglass, className: styles.pillPending };

const EvaluationRow: React.FC<{ token: string; target: ExternalInviteTarget; canEvaluate: boolean }> = ({ token, target, canEvaluate }) => {
  const waiting = target.released === false && target.state !== "completed";
  const pill = waiting ? WAITING_PILL : STATE_PILL[target.state];
  return (
    <li className={clsx(styles.evaluationRow, target.state === "completed" && styles.evaluationRowDone)}>
      <span className={styles.formIcon} aria-hidden="true">
        <TbFileDescription size={24} />
      </span>
      <div className={styles.evaluationText}>
        <span className={styles.kicker}>Avaliação</span>
        <p className={styles.evaluationTitle}>{target.formTitle}</p>
      </div>
      <span className={clsx(styles.pill, pill.className)}>
        <pill.icon size={13} aria-hidden="true" />
        {pill.label}
      </span>
      {target.appEvaluationId ? (
        // Já é avaliador designado deste projeto: segue pela tela normal (o form do link não tem os anexos).
        <ButtonLink
          to={(target.state === "completed" ? CompleteEvaluationsPaths.EVALUATION_DETAIL : CompleteEvaluationsPaths.MAKE_EVALUATION).replace(
            ":evaluationId",
            target.appEvaluationId,
          )}
          variant="outline"
          scheme="primary"
          size="sm"
          rightIcon={LuArrowRight}
        >
          Abrir no app
        </ButtonLink>
      ) : (
        canEvaluate &&
        !waiting &&
        target.state !== "completed" && (
          <ButtonLink to={externalTargetPath(token, target.projectId, target.formId)} variant="filled" scheme="primary" size="sm" rightIcon={LuArrowRight}>
            {target.state === "in_progress" ? "Continuar" : "Avaliar"}
          </ButtonLink>
        )
      )}
    </li>
  );
};

/** `/avaliar/:token` — quem é, onde, e os projetos×formulários que o convite libera (agrupados por projeto). */
const ExternalInvitePage: React.FC = () => {
  const { token = "" } = useParams<{ token: string }>();
  const { data, error, isLoading } = useExternalInviteOverview(token);
  const overview = data?.data;

  const projects = useMemo(() => {
    const byProject = new Map<string, { id: string; name: string; imageUrl: string | null; targets: ExternalInviteTarget[] }>();
    for (const target of overview?.targets ?? []) {
      const group = byProject.get(target.projectId) ?? { id: target.projectId, name: target.projectName, imageUrl: target.projectImageUrl, targets: [] };
      group.targets.push(target);
      byProject.set(target.projectId, group);
    }
    return [...byProject.values()];
  }, [overview]);

  if (isLoading) return <ExternalLoading message="Abrindo seu convite…" />;
  if (error || !overview) return <ExternalStateScreen view={resolveExternalError(error)} />;

  const { evaluator, context, targets, identity } = overview;
  const identityState = resolveExternalIdentityState(identity);
  if (identityState) {
    return (
      <ExternalStateScreen view={identityState} context={context}>
        {identity.mode === "account" && identity.status === "login_required" && (
          <Button variant="filled" scheme="primary" onClick={() => window.location.assign(buildAuthAppUrl(`${AuthPaths.SIGNIN}?redirect=${encodeURIComponent(window.location.href)}`))}>
            Entrar
          </Button>
        )}
      </ExternalStateScreen>
    );
  }
  const withAccount = identity.mode === "account";
  const done = targets.filter((target) => target.state === "completed").length;
  const percent = targets.length > 0 ? Math.round((done / targets.length) * 100) : 0;

  return (
    <div className={styles.shell}>
      <ExternalPageHeader context={context} evaluatorName={evaluator.name} />
      <main className={styles.list}>
        <ContentContainer maxWidth="xs" noPadding containerClassName={styles.listContent}>
        <section className={styles.summary}>
          <div className={styles.summaryText}>
            <h2 className={styles.greeting}>Olá, {evaluator.name.split(" ")[0]}!</h2>
            <p className={styles.subtitle}>
              Você foi convidado(a) para avaliar projetos {context.type === "event" ? "do evento" : "da apresentação"}{" "}
              <strong>{context.name}</strong>. Escolha uma avaliação para começar — suas respostas são salvas automaticamente
              {withAccount ? " e ficam registradas na sua conta." : "."}
            </p>
          </div>
          {targets.length > 0 && (
            <div className={styles.summaryProgress} aria-label={`${done} de ${targets.length} avaliações enviadas`}>
              <div className={styles.summaryProgressHead}>
                <span>
                  <strong>{done}</strong> de {targets.length} enviada{targets.length === 1 ? "" : "s"}
                </span>
                <span>{percent}%</span>
              </div>
              <span className={styles.progressTrack}>
                <span className={styles.progressFill} style={{ width: `${percent}%` }} />
              </span>
            </div>
          )}
        </section>

        {context.blocked && (
          <div>
            <InfoMessage dismissible={false} variant="warning" title="Avaliação indisponível agora" description={context.blocked.message} compact />
          </div>
        )}

        {!context.blocked && targets.length === 0 ? (
          <EmptyStateFallback
            title="Nenhuma avaliação disponível"
            description="Ainda não há projetos liberados para você avaliar. Volte a este link mais tarde."
            icon={<IconTile icon={LuClipboardCheck} size="lg" color="#9ca3af" />}
            size="small"
            centered
          />
        ) : (
          <ul className={styles.projects}>
            {projects.map((project) => {
              const projectDone = project.targets.filter((target) => target.state === "completed").length;
              return (
                <li key={project.id} className={styles.projectCard}>
                  <div className={styles.projectHeader}>
                    <ExternalMediaTile kind="project" src={project.imageUrl} size={60} className={styles.projectTile} />
                    <div className={styles.projectText}>
                      <span className={styles.kicker}>Projeto</span>
                      <p className={styles.projectName}>{project.name}</p>
                    </div>
                    <span className={clsx(styles.projectCount, projectDone === project.targets.length && styles.projectCountDone)}>
                      {projectDone}/{project.targets.length}
                    </span>
                  </div>
                  <ul className={styles.evaluations}>
                    {project.targets.map((target) => (
                      <EvaluationRow key={target.formId} token={token} target={target} canEvaluate={!context.blocked} />
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        )}
        </ContentContainer>
      </main>
    </div>
  );
};

export default ExternalInvitePage;
