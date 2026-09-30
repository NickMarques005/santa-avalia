import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { RiComputerLine, RiDeleteBinLine, RiNotification3Line, RiSmartphoneLine } from "react-icons/ri";
import Button from "@/shared/components/controls/toggle/button/Button";
import SettingsSectionComponent from "@/features/form-builder/pages/BuildFormSettingsPage/components/SettingsSectionComponent";
import { usePush } from "@/app/contexts/global/app/notifications/PushContext";
import {
  PUSH_DEVICES_QUERY_KEY,
  removePushDeviceApi,
  useGetPushDevices,
} from "@/features/notifications/services/push/pushDevice.api";
import { readStoredPushRegistration } from "@/features/notifications/helpers/pushRegistrationStorage.helpers";
import { requestToastService } from "@/resources/toast/requestToastService";
import styles from "./PushDeviceSection.module.scss";

const ENABLE_ERROR_MESSAGES = {
  unsupported: "Este navegador não suporta notificações push.",
  denied: "As notificações estão bloqueadas neste navegador. Libere nas configurações do site e tente novamente.",
  dismissed: "Você fechou o pedido de permissão. Clique em ativar novamente quando quiser.",
  "not-configured": "As notificações push ainda não estão configuradas neste ambiente.",
  error: "Não foi possível ativar as notificações. Tente novamente.",
} as const;

const PushDeviceSection = () => {
  const queryClient = useQueryClient();
  const { supported, needsInstall, permission, isRegistered, isBusy, enable, disable, sendTest } = usePush();
  const { data: devicesResponse } = useGetPushDevices();
  const [isTesting, setIsTesting] = useState(false);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const devices = devicesResponse?.data ?? [];
  const currentDeviceId = readStoredPushRegistration()?.deviceId;

  const handleEnable = async () => {
    const result = await enable();
    if (result.ok) {
      requestToastService.success("Este dispositivo agora receberá notificações push.");
      return;
    }
    requestToastService.error(ENABLE_ERROR_MESSAGES[result.reason]);
  };

  const handleTest = async () => {
    setIsTesting(true);
    try {
      const result = await sendTest();
      // Sucesso é visível por si só (a notificação chega — em foreground vira toast pelo PushProvider).
      if (result.attempted === 0) {
        requestToastService.error("Nenhum dispositivo ativo encontrado para o teste.");
      } else if (result.sent === 0) {
        requestToastService.error("Não foi possível entregar a notificação de teste.");
      }
    } catch (error) {
      requestToastService.error(error instanceof Error ? error.message : "Não foi possível enviar o teste.");
    } finally {
      setIsTesting(false);
    }
  };

  const handleRemoveDevice = async (id: string) => {
    setRemovingId(id);
    try {
      await removePushDeviceApi(id);
      await queryClient.invalidateQueries({ queryKey: [...PUSH_DEVICES_QUERY_KEY] });
    } catch {
      requestToastService.error("Não foi possível remover o dispositivo.");
    } finally {
      setRemovingId(null);
    }
  };

  const renderStatus = () => {
    if (needsInstall) {
      return (
        <p className={styles.notice}>
          No iPhone/iPad, notificações push só funcionam com o app instalado. Toque em <strong>Compartilhar</strong>,
          escolha <strong>Adicionar à Tela de Início</strong> e abra o Santa Avalia por lá para ativar.
        </p>
      );
    }

    if (!supported) {
      return <p className={styles.notice}>Este navegador não suporta notificações push.</p>;
    }

    if (permission === "denied") {
      return (
        <p className={styles.notice}>
          Você bloqueou as notificações para este site. Para receber, libere em <strong>Notificações</strong> nas
          configurações do site (ícone de cadeado ao lado do endereço) e recarregue a página.
        </p>
      );
    }

    if (isRegistered) {
      return (
        <>
          <p className={styles.status}>
            <span className={styles.statusDot} /> Ativas neste dispositivo
          </p>
          <div className={styles.actions}>
            <Button variant="outline" scheme="neutral" size="sm" onClick={handleTest} loading={isTesting}>
              Enviar notificação de teste
            </Button>
            <Button variant="ghost" scheme="neutral" size="sm" onClick={disable} loading={isBusy}>
              Desativar neste dispositivo
            </Button>
          </div>
        </>
      );
    }

    return (
      <>
        <p className={styles.notice}>
          Receba avisos importantes (início de evento, convites, pendências) no seu dispositivo, mesmo com o Santa
          Avalia fechado.
        </p>
        <div className={styles.actions}>
          <Button size="sm" onClick={handleEnable} loading={isBusy}>
            Ativar notificações neste dispositivo
          </Button>
        </div>
      </>
    );
  };

  return (
    <SettingsSectionComponent
      section={{
        id: "push-device",
        title: "Notificações push",
        description: "Avisos no seu dispositivo, mesmo com o Santa Avalia fechado.",
        icon: RiNotification3Line,
      }}
    >
      <div className={styles.content}>
        {renderStatus()}

        {devices.length > 0 && (
          <div className={styles.devices}>
            <h4 className={styles.devicesTitle}>Dispositivos com push ativo</h4>
            <ul className={styles.deviceList}>
              {devices.map((device) => {
                const DeviceIcon = device.deviceType === "mobile" ? RiSmartphoneLine : RiComputerLine;
                const isCurrent = device.id === currentDeviceId;

                return (
                  <li key={device.id} className={styles.device}>
                    <DeviceIcon size={20} className={styles.deviceIcon} />
                    <div className={styles.deviceInfo}>
                      <span className={styles.deviceName}>
                        {device.deviceName}
                        {isCurrent && <span className={styles.currentBadge}>Este dispositivo</span>}
                      </span>
                      <span className={styles.deviceMeta}>
                        Último acesso {formatDistanceToNow(new Date(device.lastSeenAt), { addSuffix: true, locale: ptBR })}
                      </span>
                    </div>
                    {!isCurrent && (
                      <Button
                        variant="ghost"
                        scheme="neutral"
                        size="sm"
                        iconOnly
                        leftIcon={RiDeleteBinLine}
                        aria-label={`Remover ${device.deviceName}`}
                        onClick={() => handleRemoveDevice(device.id)}
                        loading={removingId === device.id}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </SettingsSectionComponent>
  );
};

export default PushDeviceSection;
