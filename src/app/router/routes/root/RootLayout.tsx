
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import AuthSessionHandler from "../../route-components/AuthSessionHandler/component";
import { Outlet, ScrollRestoration } from "react-router-dom";
import ModalRenderer from "@/shared/components/modal/ModalRenderer";
import RouteToastListener from "../../route-components/RouteToastListener";

/**
 * Componente raiz da aplicação
 *
 * Onde funcionalidades globais são executadas na parte da UI
 */
const RootLayout = () => {
    const { modals } = useModalManager();

    return (
        <>
            {/* Controlador global de sessão*/}
            <AuthSessionHandler />

            {/* Listener global que processa toasts vindos por rota (sessionStorage) */}
            <RouteToastListener />

            {/* Área principal da aplicação (rotas) */}
            <Outlet />

            {/* Renderizador de modais globais */}
            <ModalRenderer modals={modals} />

            {/* Restauração do scroll ao alterar de rota */}
            <ScrollRestoration />
        </>
    );
};

export default RootLayout;