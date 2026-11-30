import { lazy } from "react";
import { RouteObject } from "react-router-dom";

// Rotas só de desenvolvimento: o import.meta.env.DEV vira false no build,
// então o import some junto e o playground fica fora do bundle de produção
const FormsIllustrationPlayground = import.meta.env.DEV
  ? lazy(() => import("@/features/main/pages/FormsIllustrationPlayground"))
  : null;

const ResultsIllustrationPlayground = import.meta.env.DEV
  ? lazy(() => import("@/features/main/pages/ResultsIllustrationPlayground"))
  : null;

const CTASectionPlayground = import.meta.env.DEV
  ? lazy(() => import("@/features/main/pages/CTASectionPlayground"))
  : null;

const DevRoutes: RouteObject[] =
  FormsIllustrationPlayground && ResultsIllustrationPlayground && CTASectionPlayground
    ? [
        { path: "/dev/forms-illustration", element: <FormsIllustrationPlayground /> },
        { path: "/dev/results-illustration", element: <ResultsIllustrationPlayground /> },
        { path: "/dev/cta-section", element: <CTASectionPlayground /> },
      ]
    : [];

export default DevRoutes;
