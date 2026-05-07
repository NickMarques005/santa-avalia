import React from "react";
import styles from "./CurrentEventLiveGeneralPage.module.scss";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import { useCurrentEventLive } from "@/features/events/contexts/CurrentLiveEventContext/useCurrentEventLive";
import {
  FaClipboardCheck,
  FaComments,
  FaFolderOpen,
  FaUser,
  FaUsers,
  FaUserTie,
  FaClock,
} from "react-icons/fa6";
import { LuInbox } from "react-icons/lu";
import { FaInfoCircle, FaCalendarAlt } from "react-icons/fa";

const CurrentEventLiveGeneralPage: React.FC = () => {
  const { event, liveState } = useCurrentEventLive();
  if (!event) return null;

  // Calcula estatísticas
  const totalProjects = event.projectIds?.length ?? 0;
  const totalParticipants = liveState.participants.length;

  // Mock de avaliações pendentes (isso viria do contexto em produção)
  const pendingEvaluations: number = 3;
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* Status do Evento */}
        <CustomWrapper>
          <ContentGroup
            title="Status do Evento"
            groupIcon={<FaInfoCircle color="currentColor" />}
            groupIconSize={18}
            hasDivider={true}
          >
            <div className={styles.statusGrid}>
              <div className={styles.statusCard}>
                <div className={styles.statusIcon}>
                  <FaUsers size={24} color="#4f46e5" />
                </div>
                <div className={styles.statusContent}>
                  <span className={styles.statusLabel}>Participantes</span>
                  <span className={styles.statusValue}>
                    {totalParticipants}
                  </span>
                </div>
              </div>

              <div className={styles.statusCard}>
                <div className={styles.statusIcon}>
                  <FaFolderOpen size={24} color="#059669" />
                </div>
                <div className={styles.statusContent}>
                  <span className={styles.statusLabel}>Projetos</span>
                  <span className={styles.statusValue}>{totalProjects}</span>
                </div>
              </div>

              <div className={styles.statusCard}>
                <div className={styles.statusIcon}>
                  <FaClipboardCheck size={24} color="#dc2626" />
                </div>
                <div className={styles.statusContent}>
                  <span className={styles.statusLabel}>Avaliações</span>
                  <span className={styles.statusValue}>
                    {pendingEvaluations}{" "}
                    {pendingEvaluations === 1 ? "pendente" : "pendentes"}
                  </span>
                </div>
              </div>
            </div>
          </ContentGroup>
        </CustomWrapper>

        {/* Informações Básicas */}
        <CustomWrapper>
          <ContentGroup
            title="Informações do Evento"
            groupIcon={<FaCalendarAlt color="currentColor" />}
            groupIconSize={18}
            hasDivider={true}
          >
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <label className={styles.infoLabel}>Nome do Evento</label>
                <div className={styles.infoValue}>{event.name}</div>
              </div>

              {event.description && (
                <div className={styles.infoItem}>
                  <label className={styles.infoLabel}>Descrição</label>
                  <div className={styles.infoValueLong}>
                    {event.description}
                  </div>
                </div>
              )}

              {event.period && (
                <>
                  {event.period.startDate && (
                    <div className={styles.infoItem}>
                      <label className={styles.infoLabel}>Data de Início</label>
                      <div className={styles.infoValue}>
                        {new Date(event.period.startDate).toLocaleDateString(
                          "pt-BR",
                          {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}
                      </div>
                    </div>
                  )}

                  {event.period.endDate && (
                    <div className={styles.infoItem}>
                      <label className={styles.infoLabel}>
                        Data de Término
                      </label>
                      <div className={styles.infoValue}>
                        {new Date(event.period.endDate).toLocaleDateString(
                          "pt-BR",
                          {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}

              {event.location && (
                <div className={styles.infoItem}>
                  <label className={styles.infoLabel}>Local</label>
                  <div className={styles.infoValue}>
                    {event.location.name}
                    {event.location.address && (
                      <div className={styles.addressText}>
                        {event.location.address}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </ContentGroup>
        </CustomWrapper>

        {/* Organizadores */}
        {event.organizers && event.organizers.length > 0 && (
          <CustomWrapper>
            <ContentGroup
              title="Organizadores"
              groupIcon={<FaUserTie color="currentColor" />}
              groupIconSize={18}
              hasDivider={true}
            >
              <div className={styles.organizersList}>
                {event.organizers.map((organizer) => (
                  <div key={organizer.id} className={styles.organizerItem}>
                    <div className={styles.organizerAvatar}>
                      {organizer.avatar ? (
                        <img
                          src={organizer.avatar}
                          alt={organizer.name}
                          className={styles.avatarImage}
                        />
                      ) : (
                        <FaUser size={20} color="#6b7280" />
                      )}
                    </div>
                    <div className={styles.organizerInfo}>
                      <div className={styles.organizerName}>
                        {organizer.name}
                      </div>
                      {organizer.email && (
                        <div className={styles.organizerEmail}>
                          {organizer.email}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ContentGroup>
          </CustomWrapper>
        )}

        {/* Atividade Recente */}
        <CustomWrapper>
          <ContentGroup
            title="Atividade Recente"
            groupIcon={<FaClock color="currentColor" />}
            groupIconSize={18}
            hasDivider={true}
          >
            <div className={styles.activityList}>
              {liveState.messages.map((msg) => (
                <div key={msg.id} className={styles.activityItem}>
                  <div className={styles.activityIcon}>
                    <FaComments size={16} color="#6b7280" />
                  </div>
                  <div className={styles.activityContent}>
                    <p className={styles.activityText}>{msg.text}</p>
                    <span className={styles.activityTime}>
                      {new Date(msg.createdAt).toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              ))}

              {liveState.messages.length === 0 && (
                <div className={styles.emptyActivity}>
                  <LuInbox size={32} color="#d1d5db" />
                  <p>Nenhuma atividade recente</p>
                </div>
              )}
            </div>
          </ContentGroup>
        </CustomWrapper>
      </div>
    </div>
  );
};

export default CurrentEventLiveGeneralPage;
