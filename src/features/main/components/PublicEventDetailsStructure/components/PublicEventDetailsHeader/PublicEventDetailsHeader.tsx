import React from "react";
import styles from "./PublicEventDetailsHeader.module.scss";
import { PublicEventDetailsHeaderProps } from "./types";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup/AvatarGroup";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import { formatEventPeriodLabel } from "@/features/events/helpers/eventPeriodFormat";
import { buildSlug } from "@/shared/utils/string/slugHandler";
import images from "@/shared/utils/ui/images/images";
import { BREADCRUMB_HIDDEN } from "@/shared/constants/component/breadcrumb.values";
import { LuCalendarDays, LuMapPin, LuShare2, LuUsers } from "react-icons/lu";
const PublicEventDetailsHeader: React.FC<PublicEventDetailsHeaderProps> = ({
  eventDetails,
  isLoading
}) => {
  if (isLoading || !eventDetails) {
    return <div className={styles.headerSkeleton} aria-hidden="true" />;
  }
  const {
    id,
    name,
    imageUrl,
    period,
    location,
    shortDescription,
    members = [],
    memberCount = 0,
    tags = []
  } = eventDetails;
  const periodLabel = formatEventPeriodLabel(period);
  const locationLabel = location?.name ? location.address ? `${location.name} — ${location.address}` : location.name : null;
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: name,
        url: window.location.href
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  // Monta o labelMap dinamicamente com o ID e slug do evento
  // URL: /eventos/ver/:id/:slug
  // Resultado: Home / Eventos / <nome do evento>
  const eventSlug = buildSlug(name);
  const breadcrumbLabelMap: Record<string, string> = {
    eventos: "Eventos",
    ver: BREADCRUMB_HIDDEN,
    // oculta o segmento "ver"
    [id]: BREADCRUMB_HIDDEN,
    // oculta o ID
    [eventSlug]: name // substitui o slug pelo nome legível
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
                    {memberCount} participante{memberCount !== 1 ? "s" : ""}
                  </span>
                </div>}
            </div>

            {tags.length > 0 && <div className={styles.tags}>
                {tags.map(tag => <span key={tag} className={styles.tag}>
                    {tag}
                  </span>)}
              </div>}

            {members.length > 0 && <div className={styles.avatarRow}>
                <AvatarGroup members={members.slice(0, 5)} maxVisible={5} size={34} hasLabel={false} />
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