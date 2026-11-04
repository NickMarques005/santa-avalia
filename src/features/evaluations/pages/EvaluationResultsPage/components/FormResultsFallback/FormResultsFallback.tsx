import React from "react";
import clsx from "clsx";
import {
  LuCalendarCheck,
  LuCalendarDays,
  LuClock,
  LuFolderOpen,
  LuRepeat,
} from "react-icons/lu";
import styles from "./FormResultsFallback.module.scss";
import { FormResultsFallbackProps } from "./types";
import ScoreAnimatedBadge from "@/shared/components/primitives/badge/ScoreAnimatedBadge";
import images from "@/shared/utils/ui/images/images";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import {
  NO_GRADE_LABEL,
  formatFinalGrade,
  hasFinalGrade,
} from "@/shared/utils/points/formatFinalGrade";

const DEFAULT_MAX_SCORE = 10;

const formatDateTime = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : null;

/**
 * Resultado de quem NÃO é da organização: só a PRÓPRIA avaliação (a consolidada é da organização).
 */
const FormResultsFallback: React.FC<FormResultsFallbackProps> = ({
  bundle,
}) => {
  const { evaluation, form, project, event } = bundle;
  const themeColor = form.theme?.color ?? "blue";
  const isCompleted = evaluation.status === "completed";
  const maxScore = form.settings?.evaluation?.maxScore ?? DEFAULT_MAX_SCORE;
  const grade = evaluation.finalGrade;
  const sentAt = isCompleted
    ? formatDateTime(evaluation.submittedAt ?? evaluation.updatedAt)
    : null;

  const details = [
    { icon: LuFolderOpen, label: "Projeto", value: project.name },
    event ? { icon: LuCalendarDays, label: "Evento", value: event.name } : null,
    { icon: LuRepeat, label: "Rodada", value: String(evaluation.round) },
    sentAt
      ? { icon: LuCalendarCheck, label: "Enviada em", value: sentAt }
      : null,
  ].filter((item) => item !== null);

  return (
    <section
      className={clsx(styles.card, `theme-${themeColor}`)}
      style={
        {
          "--evaluation-theme-color": getThemeColor(themeColor),
        } as React.CSSProperties
      }
    >
      <header className={styles.header}>
        <div className={styles.iconWrapper}>
          <img
            className={
              form.formSnapshotUrl ? styles.snapshotImg : styles.iconImg
            }
            src={
              form.formSnapshotUrl ??
              images.form_images.illustrations.generic_form_icon
            }
            alt=""
          />
        </div>
        <div className={styles.headerText}>
          <span className={styles.eyebrow}>Sua avaliação</span>
          <h2 className={styles.title}>{form.header?.title ?? form.title}</h2>
        </div>
        <span className={clsx(styles.status, isCompleted && styles.statusDone)}>
          {isCompleted ? "Enviada" : "Não finalizada"}
        </span>
      </header>

      <div className={styles.body}>
        <div className={styles.gradeBlock}>
          {isCompleted && hasFinalGrade(grade) ? (
            <>
              <ScoreAnimatedBadge
                score={grade}
                maxScore={maxScore}
                color={getThemeColor(themeColor)}
                size={132}
                strokeWidth={9}
                delay={300}
              />
              <span className={styles.gradeCaption}>
                Nota atribuída <strong>{formatFinalGrade(grade)}</strong> /{" "}
                {maxScore}
              </span>
            </>
          ) : (
            <>
              <span className={styles.noGrade}>
                {isCompleted ? NO_GRADE_LABEL : "—"}
              </span>
              <span className={styles.gradeCaption}>
                {isCompleted
                  ? "Este formulário não gera nota."
                  : "Esta avaliação ainda não foi finalizada."}
              </span>
            </>
          )}
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <ul className={styles.details}>
          {details.map(({ icon: Icon, label, value }) => (
            <li key={label} className={styles.detail}>
              <span className={styles.detailIcon}>
                <Icon size={16} />
              </span>
              <span className={styles.detailText}>
                <span className={styles.detailLabel}>{label}</span>
                <span className={styles.detailValue}>{value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {!isCompleted && (
        <p className={styles.note}>
          <LuClock size={14} /> A nota aparece aqui depois que você finalizar a
          avaliação.
        </p>
      )}
    </section>
  );
};

export default FormResultsFallback;
