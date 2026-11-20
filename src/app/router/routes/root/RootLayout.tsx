import { Suspense, lazy } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import { Outlet } from "react-router-dom";
import ModalRenderer from "@/shared/components/overlay/modal/ModalRenderer";
import RouteToastListener from "../../route-components/RouteToastListener";
import PrintRenderer from "@/features/print/components/PrintRenderer";
import ScrollToTop from "@/shared/components/layout/ScrollToTop";
import AppPopupControllerGroup from "@/features/ui/popup/controllers/app";
import AppPanelControllerGroup from "@/features/ui/panel/controllers";
import CookieNotice from "@/features/legal/components/CookieNotice";
import EventProgressToastController from "@/features/notifications/components/EventProgressToastController";
import NotificationPopupController from "@/features/notifications/components/NotificationPopupController";
import RouteProgressBar from "../../route-components/RouteProgressBar";
import RouteLoadingFallback from "../../route-components/RouteLoadingFallback";
import FormSessionPillController from "@/features/form-builder/components/FormSessionPillController";
import FormsEditingNowToastController from "@/features/form-builder/components/FormsEditingNowToastController";

const FormSnapshotRenderTarget = lazy(
  () => import("@/features/form-builder/components/FormSnapshotRenderTarget"),
);
//import { resourceToastService } from "@/resources/toast/resourceToastService";
//import { requestToastService } from "@/resources/toast/requestToastService";

/**
 * Componente raiz da aplicação
 *
 * Onde funcionalidades globais são executadas na parte da UI
 */
const RootLayout = () => {
  const { modals } = useModalManager();
  const hasBuilderForm = useFormBuilderStore((s) => !!s.formData?.id);

  return (
    <>
      {/* Componente que garante scroll to top ao trocar de rota */}
      <ScrollToTop />

      {/* Listener global que processa toasts vindos por rota (sessionStorage) */}
      <RouteToastListener />

      {/* Toasts de marco/fase do evento (catch-up + ao vivo) — precisa do router para navegar */}
      <EventProgressToastController />

      {/* Popups das notificações: apresentação começou/encerrou, resultados publicados, cargo alterado */}
      <NotificationPopupController />

      {/* Toast único "forms que você editou estão sendo editados agora" (persistente) */}
      <FormsEditingNowToastController />

      {/* Barra de progresso do topo — reflete navegação/carregamento real */}
      <RouteProgressBar />

      {/* Área principal da aplicação (rotas) */}
      <Suspense fallback={<RouteLoadingFallback />}>
        <Outlet />
      </Suspense>

      {/* Renderizador de modais globais */}
      <ModalRenderer modals={modals} />

      {/* Alvo (fora da viewport) do screenshot do form builder — aqui e não
          no builder pra captura funcionar depois que o usuário sai dele. */}
      {hasBuilderForm && (
        <Suspense fallback={null}>
          <FormSnapshotRenderTarget />
        </Suspense>
      )}

      {/* Pill da sessão do form (fora do builder, enquanto o store guarda um form) */}
      <FormSessionPillController />

      {/* Renderizador de impressão */}
      <PrintRenderer />

      {/* Controlador de popups globais */}
      <AppPopupControllerGroup />

      {/* Controlador de paineis globais */}
      <AppPanelControllerGroup />

      {/* Aviso e preferências de cookies */}
      <CookieNotice />

      {
        /*
      (
        <div style={{ position: "fixed", bottom: "16px", right: "16px", display: "flex", gap: "8px", padding: "8px 0" }}>
          <button
            onClick={() =>
              requestToastService.success("Usuário atualizado com sucesso.")
            }
          >
            ✅ Request Success
          </button>
          <button onClick={() => requestToastService.error("Failed to fetch")}>
            ❌ Request Error
          </button>
          <button
            onClick={() =>
              resourceToastService.success({
                title: "Evento publicado",
                message: 'O evento "Feira de Ciências 2025" está disponível.',
              })
            }
          >
            ✅ Resource Success
          </button>
          <button
            onClick={() =>
              resourceToastService.info({
                title: "Atenção",
                message: "Formulário salvo automaticamente.",
              })
            }
          >
            ℹ️ Resource Info
          </button>
          <button
            onClick={() =>
              resourceToastService.error({
                title: "Falha ao salvar",
                message: "Não foi possível salvar o formulário.",
              })
            }
          >
            ❌ Resource Error
          </button>
        </div>
      )
        */
      }
    </>
  );
};

export default RootLayout;
