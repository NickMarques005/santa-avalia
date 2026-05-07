import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import { Outlet } from "react-router-dom";
import ModalRenderer from "@/shared/components/overlay/modal/ModalRenderer";
import RouteToastListener from "../../route-components/RouteToastListener";
import PrintRenderer from "@/features/print/components/PrintRenderer";
import ScrollToTop from "@/shared/components/layout/ScrollToTop";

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

            {/* Área principal da aplicação (rotas) */}
            <Outlet />

            {/* Renderizador de modais globais */}
            <ModalRenderer modals={modals} />

            {/* Renderizador de impressão */}
            <PrintRenderer />
        </>
    );
};

export default RootLayout;