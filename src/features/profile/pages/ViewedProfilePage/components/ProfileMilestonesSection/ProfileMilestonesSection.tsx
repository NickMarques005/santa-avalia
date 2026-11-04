import React from "react";
import { Link } from "react-router-dom";
import { LuClipboardCheck, LuLogIn } from "react-icons/lu";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { useGetProfileMilestones } from "@/features/profile/services/useProfileQueries.api";
import { pluralize } from "@/features/profile/helpers/profile.helpers";
import type { ProfileMilestoneItem } from "@/features/profile/types/profile.types";
import styles from "./ProfileMilestonesSection.module.scss";

/** "Entrou em **Feira** como organizador" / "Concluiu 3 avaliações em **Feira**" — o evento vai em negrito, com link. */
const MilestoneText: React.FC<{ milestone: ProfileMilestoneItem }> = ({ milestone }) => {
  const eventLink = (
    <Link to={eventViewPath(milestone.event.slug)} className={styles.eventLink}>
      {milestone.event.name}
    </Link>
  );

  if (milestone.type === "evaluated") {
    return (
      <>
        Concluiu {pluralize(milestone.count ?? 0, "avaliação", "avaliações")} em {eventLink}
      </>
    );
  }
  return (
    <>
      Entrou em {eventLink} como {milestone.role === "organizer" ? "organizador(a)" : "membro"}
    </>
  );
};

const ProfileMilestonesSection: React.FC<{ username: string }> = ({ username }) => {
  const { data: milestones = [] } = useGetProfileMilestones(username, true);

  // Complemento: sem marcos (ou se a consulta falhar) a seção simplesmente não aparece.
  if (milestones.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="profile-milestones-title">
      <h2 id="profile-milestones-title" className={styles.title}>
        Marcos recentes
      </h2>
      <ol className={styles.list}>
        {milestones.map((milestone) => {
          const Icon = milestone.type === "evaluated" ? LuClipboardCheck : LuLogIn;
          return (
            <li key={milestone.id} className={styles.item}>
              <span className={styles.icon} aria-hidden>
                <Icon size={16} />
              </span>
              <p className={styles.text}>
                <MilestoneText milestone={milestone} />
              </p>
              <time className={styles.date} dateTime={milestone.at}>
                {formatDateCompactLabel(milestone.at)}
              </time>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default ProfileMilestonesSection;
