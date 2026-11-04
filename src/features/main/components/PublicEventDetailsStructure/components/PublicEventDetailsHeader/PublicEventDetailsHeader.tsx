import React from "react";
import styles from "./PublicEventDetailsHeader.module.scss";
import { PublicEventDetailsHeaderProps } from "./types";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup/AvatarGroup";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import { formatEventPeriodLabel } from "@/features/events/helpers/eventPeriodFormat";
import { publicEventUrl } from "@/features/main/constants/publicEventPaths";
import images from "@/shared/utils/ui/images/images";
import { LuCalendarDays, LuMapPin, LuShare2, LuTrophy, LuUsers } from "react-icons/lu";
const PublicEventDetailsHeader: React.FC<PublicEventDetailsHeaderProps> = ({
  eventDetails,
  isLoading
}) => {
  if (isLoading || !eventDetails) {
    return <div className={styles.headerSkeleton} aria-hidden="true" />;
  }
  const {
    canonicalSlug,
    name,
    imageUrl,
    period,
    location,
    shortDescription,
    members = [],
    memberCount = 0,
    tags = [],
    results
  } = eventDetails;
  const periodLabel = formatEventPeriodLabel(period);
  const locationLabel = location?.name ? location.address ? `${location.name} — ${location.address}` : location.name : null;
  // Sempre a URL canônica (slug vigente), mesmo que a pessoa tenha chegado por um slug antigo.
  const shareUrl = publicEventUrl(canonicalSlug);
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: name,
        url: shareUrl
      });
    } else {
      await navigator.clipboard.writeText(shareUrl);
    }
  };

  // URL: /eventos/:slug/<aba> → Home / Eventos / <nome do evento>
  const breadcrumbLabelMap: Record<string, string> = {
    eventos: "Eventos",
    // substitui o slug pelo nome legível
    [canonicalSlug]: name
  };
  return <header className={styles.header}>
      {/* Background */}
      <div className={styles.bgLayer} aria-hidden="true">
        {imageUrl ? <img src={imageUrl} alt="" className={styles.bgImage} /> : <div className={styles.bgFallback} />}
        <div className={styles.bgMask} />
      </div>

      <div className={styles.headerInner}>
        {/* Breadcrumb — Home / Eventos / Nome do Evento */}
        <div className={styles.breadcrumbRow}>
          <AppRouteBreadcrumb size="sm" variant="light" labelMap={breadcrumbLabelMap} prefix={{
          to: "/",
          label: "Página Inicial"
        }} />
        </div>

        <div className={styles.headerContent}>
          {/* Info */}
          <div className={styles.infoSection}>
            <h1 className={styles.title}>{name}</h1>

            {shortDescription && <p className={styles.description}>{shortDescription}</p>}

            <div className={styles.metaList}>
              {periodLabel && <div className={styles.metaItem}>
                  <LuCalendarDays size={15} color="rgba(255,255,255,0.72)" />
                  <span>{periodLabel}</span>
                </div>}
              {locationLabel && <div className={styles.metaItem}>
                  <LuMapPin size={15} color="rgba(255,255,255,0.72)" />
                  <span>{locationLabel}</span>
                </div>}
              {memberCount > 0 && <div className={styles.metaItem}>
                  <LuUsers size={15} color="rgba(255,255,255,0.72)" />
                  <span>
                    {memberCount} {memberCount !== 1 ? "membros" : "membro"} na equipe
                  </span>
                </div>}
              {results?.published && <div className={styles.metaItem}>
                  <LuTrophy size={15} color="rgba(255,255,255,0.72)" />
                  <span>Resultados publicados</span>
                </div>}
            </div>

            {tags.length > 0 && <div className={styles.tags}>
                {tags.map(tag => <span key={tag} className={styles.tag}>
                    {tag}
                  </span>)}
              </div>}

            {members.length > 0 && <div className={styles.avatarRow}>
                <AvatarGroup members={members.slice(0, 5).map(person => ({
          id: person.id,
          name: person.name,
          avatar: person.avatarUrl ?? undefined
        }))} maxVisible={5} size={34} hasLabel={false} />
              </div>}
          </div>

          {/* Card de Evento */}
          <div className={styles.cardSection}>
            <div className={styles.eventCard}>
              <div className={styles.cardImageWrapper}>
                {imageUrl ? <img src={imageUrl} alt={name} className={styles.cardImage} /> : <div className={styles.cardImageFallback}>
                    <img src={images.event_images.logo.santaavalia_event_vector_icon} alt="Ícone do app de evento" />
                  </div>}
              </div>

              <button className={styles.shareButton} onClick={handleShare} aria-label="Compartilhar evento" type="button">
                <LuShare2 size={16} color="#fff" />
                <span>Compartilhar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>;
};
export default PublicEventDetailsHeader;