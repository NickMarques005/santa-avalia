import { Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import FormsPage from "@/features/desktop/sub-features/workspace/forms/pages/GeneralFormsPage";
import MyFormsPage from "@/features/desktop/sub-features/workspace/forms/pages/MyFormsPage";
import ProjectFormsPage from "@/features/desktop/sub-features/workspace/forms/pages/ProjectFormsPage";
import FormsStructure from "@/features/desktop/sub-features/workspace/forms/components/base/FormsStructure";

const FormsRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.WORKSPACE_MY_FORMS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      {
        index: true,
        element:
          <FormsStructure>
            <FormsPage />
          </FormsStructure>,
      },
      {
        path: "proprio",
        element:
          <FormsStructure>
            <MyFormsPage />
          </FormsStructure>,
      },
      {
        path: "projetos",
        element:
          <FormsStructure>
            <ProjectFormsPage />
          </FormsStructure>,
      },
    ],
  },
];

export default FormsRoutes;