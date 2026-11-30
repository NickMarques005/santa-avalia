import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import MainPaths from "@/shared/constants/paths/mainPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";

const relative = (p: string) => p.replace(/^\/+/, "");

const LegalRoutes: RouteObject[] = [
  {
    path: relative(MainPaths.TERMS),
    lazy: lazyPage(() => import("@/features/legal/pages/LegalDocumentPage"), { render: (LegalDocumentPage) => <LegalDocumentPage documentKey="terms" /> }),
    errorElement: <NotFoundErrorPage />,
  },
  {
    path: relative(MainPaths.PRIVACY),
    lazy: lazyPage(() => import("@/features/legal/pages/LegalDocumentPage"), { render: (LegalDocumentPage) => <LegalDocumentPage documentKey="privacy" /> }),
    errorElement: <NotFoundErrorPage />,
  },
  {
    path: relative(MainPaths.COOKIES),
    lazy: lazyPage(() => import("@/features/legal/pages/LegalDocumentPage"), { render: (LegalDocumentPage) => <LegalDocumentPage documentKey="cookies" /> }),
    errorElement: <NotFoundErrorPage />,
  },
];

export default LegalRoutes;
