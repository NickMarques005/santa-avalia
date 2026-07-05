import React from "react";
import styles from "./HeaderEventBanner.module.scss";
import { HeaderEventBannerProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import {
  formatFullDateTime,
  formatHourFromISOString,
} from "@/shared/utils/date/formatDate";
import StatusEventContainer from "../StatusEventContainer";
import EventInfoBalloon from "../EventInfoBalloon";
import StatusEventBalloon from "../StatusEventBalloon";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { FaCalendarDays, FaClock, FaLocationDot } from "react-icons/fa6";
import {
  LuPencilLine,
  LuFolderOpen,
  LuFilePlus2,
  LuUserPlus,
  LuClipboardList,
  LuCopy,
  LuDownload,
  LuArchive,
  LuRefreshCw,
  LuTrash2,
  LuChartBar,
} from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";

type BannerAction =
  | "edit"
  | "add_resource"
  | "create_form"
  | "invite_member"
  | "create_task"
  | "generate_report"
  | "duplicate"
  | "archive"
  | "export"
  | "reactivate"
  | "delete";

const HeaderEventBanner: React.FC<HeaderEventBannerProps> = ({ event }) => {
  const { isTabletSmallDown, isMobileDown } = useResponsive();

  const getFirstEventTime = (): string | null => {
    if (!event.period?.slots || event.period.slots.length === 0) return null;
    const firstSlot = event.period.slots[0];
    if (!firstSlot.startTime) return null;
    const dateBase =
      event.period.startDate || new Date().toISOString().split("T")[0];
    const isoString = `${dateBase}T${firstSlot.startTime}:00`;
    return formatHourFromISOString(isoString);
  };

  const getLocation = () => {
    if (!event.location?.name) return "Local não definido";
    return event.location.name;
  };

  const handlePublish = () => {
    console.log("Publicar evento");
  };

  const handleAction = (value: BannerAction) => {
    console.log("Ação:", value);
    // TODO: implementar navegação/ações reais
  };

  const isCancelledOrCompleted =
    event.status === "cancelled" || event.status === "completed";

  const resourceActions = [
    {
      label: "Adicionar recurso",
      value: "add_resource" as BannerAction,
      icon: LuFolderOpen,
    },
    {
      label: "Criar formulário",
      value: "create_form" as BannerAction,
      icon: LuFilePlus2,
    },
    {
      label: "Convidar membro",
      value: "invite_member" as BannerAction,
      icon: LuUserPlus,
    },
    {
      label: "Criar tarefa",
      value: "create_task" as BannerAction,
      icon: LuClipboardList,
    },
    {
      label: "Gerar relatório",
      value: "generate_report" as BannerAction,
      icon: LuChartBar,
    },
  ];

  const moreActions = [
    {
      label: "Duplicar evento",
      value: "duplicate" as BannerAction,
      icon: LuCopy,
    },
    {
      label: "Exportar dados",
      value: "export" as BannerAction,
      icon: LuDownload,
    },
    {
      label: "Arquivar evento",
      value: "archive" as BannerAction,
      icon: LuArchive,
      hasBottomDivider: true,
    },
    ...(isCancelledOrCompleted
      ? [
          {
            label: "Reativar evento",
            value: "reactivate" as BannerAction,
            icon: LuRefreshCw,
            hasBottomDivider: true,
          },
        ]
      : []),
    {
      label: "Excluir evento",
      value: "delete" as BannerAction,
      icon: LuTrash2,
      variant: "danger" as const,
    },
  ];

  const firstEventTime = getFirstEventTime();

  const showDesktopActionRow = !isTabletSmallDown;

  const actionRow = (
    <div className={styles.actionRow}>
      <div className={styles.leftActions}>
        <Button
          leftIcon={LuPencilLine}
          variant="filled"
          scheme="white"
          onClick={() => handleAction("edit")}
          iconOnly={isMobileDown}
        >
          Editar evento
        </Button>

        <ActionDropdown<BannerAction>
          label={isTabletSmallDown ? undefined : "Recursos"}
          icon={LuFolderOpen}
          iconOnly={isTabletSmallDown}
          actions={resourceActions}
          onSelect={handleAction}
          buttonVariant={!isTabletSmallDown ? "outline" : "filled"}
          buttonScheme={"white"}
          dropdownVariant="light"
          radius={"pill"}
          iconStyle="flat"
          showChevron={true}
          dropdownMaxWidth={220}
          ariaLabel="Recursos"
        />
      </div>

      <ActionDropdown<BannerAction>
        iconOnly
        actions={moreActions}
        onSelect={handleAction}
        buttonVariant={!isTabletSmallDown ? "outline" : "filled"}
        buttonScheme={"white"}
        dropdownVariant="light"
        radius="pill"
        showChevron={false}
        ariaLabel="Mais ações"
        iconStyle="flat"
        dropdownMaxWidth={200}
      />
    </div>
  );

  return (
    <div className={styles.banner}>
      <div className={styles.background}>
        <div className={styles.gradient} />
        {event.image?.url ? (
          <div className={styles.imgContainer}>
            <div className={styles.eventImageWrapper}>
              <img
                src={event.image.url}
                alt={event.name}
                className={styles.eventImage}
              />
            </div>
          </div>
        ) : (
          <div className={styles.imgContainer}>
            <div className={styles.eventImageWrapper}>
              <div className={styles.placeholderIllustration}>
                <img
                  src={
                    images.main_images.illustration
                      .main_page_highlights_illustration
                  }
                  alt="Ilustração do evento"
                  className={styles.placeholderIllustrationImage}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.infoContainer}>
          {/* Topo: info pills + status */}
          <div className={styles.topSection}>
            {isTabletSmallDown ? (
              <EventInfoBalloon
                event={event}
                variant="dark"
                placement="bottom-start"
              />
            ) : (
              <div className={styles.infoEventContainer}>
                <div className={styles.infoPill}>
                  <FaCalendarDays size={12} color="rgba(255, 255, 255, 0.85)" />
                  <span className={styles.infoText}>
                    {event.period?.startDate
                      ? formatFullDateTime(event.period.startDate)
                      : "Data não definida"}
                  </span>
                </div>
                <div className={styles.infoPill}>
                  <FaClock size={12} color="rgba(255, 255, 255, 0.85)" />
                  <span className={styles.infoText}>
                    {firstEventTime || "Horário não configurado"}
                  </span>
                </div>
                <div className={styles.infoPill}>
                  <FaLocationDot size={12} color="rgba(255, 255, 255, 0.85)" />
                  <span className={styles.infoText}>{getLocation()}</span>
                </div>
              </div>
            )}

            {isTabletSmallDown ? (
              <StatusEventBalloon
                isReady={false}
                status={event.status}
                onPublish={handlePublish}
                variant="dark"
                placement="bottom-end"
              />
            ) : (
              <StatusEventContainer
                isReady={false}
                status={event.status}
                onPublish={handlePublish}
              />
            )}
          </div>

          {/* Base: título + descrição + actions */}
          <div className={styles.bottomSection}>
            <div className={styles.infoContent}>
              <h1 className={styles.eventTitle}>{event.name}</h1>
              <p className={styles.eventDescription}>
                {event.shortDescription}
              </p>
            </div>

            {showDesktopActionRow && actionRow}
          </div>
        </div>

        {showDesktopActionRow ? null : (
          <div className={styles.mobileActionContainer}>{actionRow}</div>
        )}
      </div>
    </div>
  );
};

export default HeaderEventBanner;
