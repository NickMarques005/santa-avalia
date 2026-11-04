import { Suspense } from "react";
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
import RouteProgressBar from "../../route-components/RouteProgressBar";
import RouteLoadingFallback from "../../route-components/RouteLoadingFallback";
//import { resourceToastService } from "@/resources/toast/resourceToastService";
//import { requestToastService } from "@/resources/toast/requestToastService";

/**
 * Componente raiz da aplicação
 *
 * Onde funcionalidades globais são executadas na parte da UI
 */
const RootLayout = () => {
  const { modals } = useModalManager();

  return (
    <>
      {/* Componente que garante scroll to top ao trocar de rota */}
      <ScrollToTop />

      {/* Listener global que processa toasts vindos por rota (sessionStorage) */}
      <RouteToastListener />

      {/* Toasts de marco/fase do evento (catch-up + ao vivo) — precisa do router para navegar */}
      <EventProgressToastController />

      {/* Barra de progresso do topo — reflete navegação/carregamento real */}
      <RouteProgressBar />

      {/* Área principal da aplicação (rotas) */}
      <Suspense fallback={<RouteLoadingFallback />}>
        <Outlet />
      </Suspense>

      {/* Renderizador de modais globais */}
      <ModalRenderer modals={modals} />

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
