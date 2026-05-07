import { PublicProjectDetailsProvider } from "@/features/main/contexts/PublicProjectDetailsContext";
import PublicProjectDetailsPage from "../../pages/PublicProjectDetailsPage";

/**
 * Entry point da rota /projetos/:slug
 * Envolve a página com o provider que gerencia o fetch dos detalhes do projeto.
 * Sem sub-rotas — Outlet não é necessário aqui.
 */
const PublicProjectDetailsStructure = () => {
  return (
    <PublicProjectDetailsProvider>
      <PublicProjectDetailsPage />
    </PublicProjectDetailsProvider>
  );
};

export default PublicProjectDetailsStructure;