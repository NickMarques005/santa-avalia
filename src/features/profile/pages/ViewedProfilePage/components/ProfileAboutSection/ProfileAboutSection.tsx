import React from "react";
import clsx from "clsx";
import { FaLinkedin } from "react-icons/fa6";
import { LuBriefcase, LuBuilding2, LuGlobe, LuGraduationCap, LuPencil } from "react-icons/lu";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import { useGetProfileDisciplines } from "@/features/profile/services/useProfileQueries.api";
import { pluralize } from "@/features/profile/helpers/profile.helpers";
import type { ProfileAboutSectionProps } from "./types";
import styles from "./ProfileAboutSection.module.scss";

const ProfileAboutSection: React.FC<ProfileAboutSectionProps> = ({ username, about, isOwner }) => {
  const { data: disciplines = [], isPending } = useGetProfileDisciplines(username, true);

  const links = [
    { href: about.lattesUrl, label: "Currículo Lattes", icon: LuGraduationCap },
    { href: about.linkedinUrl, label: "LinkedIn", icon: FaLinkedin },
    { href: about.websiteUrl, label: "Site", icon: LuGlobe },
  ].filter((link) => link.href);

  const hasAbout = Boolean(about.bio || about.institution || about.position || links.length > 0);
  const hasContent = hasAbout || disciplines.length > 0;

  // Sem nada preenchido, só dá para afirmar "vazio" depois de saber das disciplinas (evita piscar o fallback).
  if (!hasAbout && isPending) return <SkeletonBox width="100%" height="96px" radius="20px" />;

  // Quem é dono vê o convite; quem visita vê só o aviso. Com algo preenchido, cada campo vazio ganha o seu fallback.
  const ownerOrVisitor = isOwner ? "Você ainda não" : "Esta pessoa ainda não";

  return (
    <section className={styles.card} aria-labelledby="profile-about-title">
      <header className={styles.header}>
        <h2 id="profile-about-title" className={styles.title}>
          Sobre
        </h2>
        {isOwner && hasContent && (
          <ButtonLink
            to={CompleteSettingsPaths.PROFILE}
            variant="ghost"
            scheme="neutral"
            size="sm"
            leftIcon={LuPencil}
            aria-label="Editar o Sobre do perfil"
          >
            Editar
          </ButtonLink>
        )}
      </header>

      {!hasContent ? (
        <div className={styles.invite}>
          <p className={styles.inviteText}>
            {isOwner
              ? "Conte um pouco sobre você: bio, instituição e links ajudam quem acessa seu perfil a saber quem você é."
              : "Esta pessoa ainda não preencheu o Sobre do perfil."}
          </p>
          {isOwner && (
            <ButtonLink to={CompleteSettingsPaths.PROFILE} variant="outline" scheme="neutral" size="sm" leftIcon={LuPencil}>
              Completar perfil
            </ButtonLink>
          )}
        </div>
      ) : (
        <>
          {about.bio ? (
            <p className={styles.bio}>{about.bio}</p>
          ) : (
            <p className={styles.empty}>{ownerOrVisitor} escreveu {isOwner ? "sua" : "uma"} bio.</p>
          )}

          <ul className={styles.meta}>
            <li className={clsx(styles.metaItem, !about.position && styles.empty)}>
              <LuBriefcase size={15} aria-hidden />
              {about.position || "Cargo não informado"}
            </li>
            <li className={clsx(styles.metaItem, !about.institution && styles.empty)}>
              <LuBuilding2 size={15} aria-hidden />
              {about.institution || "Instituição não informada"}
            </li>
          </ul>

          {links.length > 0 ? (
            <div className={styles.links}>
              {links.map((link) => (
                <ButtonLink
                  key={link.label}
                  href={link.href}
                  external
                  variant="outline"
                  scheme="neutral"
                  size="sm"
                  leftIcon={link.icon}
                >
                  {link.label}
                </ButtonLink>
              ))}
            </div>
          ) : (
            <p className={styles.empty}>Nenhum link informado.</p>
          )}

          <div className={styles.disciplines}>
            <h3 className={styles.subtitle}>Responsável pelas disciplinas</h3>
            {disciplines.length > 0 ? (
              <ul className={styles.chips}>
                {disciplines.map((discipline) => (
                  <li key={discipline.name} className={styles.chip}>
                    {discipline.name}
                    {discipline.eventCount > 1 && (
                      <span className={styles.chipCount}>{pluralize(discipline.eventCount, "evento", "eventos")}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.empty}>Nenhuma disciplina vinculada.</p>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default ProfileAboutSection;
