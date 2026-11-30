import { Outlet, useOutletContext } from "react-router-dom";
import { AppLayoutContext } from "../../types/app-layout.types";

const AppRouteWrapper = () => {
  const layoutContext = useOutletContext<AppLayoutContext>();
  return <Outlet context={layoutContext} />;
};

export default AppRouteWrapper;
