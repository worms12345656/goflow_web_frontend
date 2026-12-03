import { lazy } from "react";
// project import
import Loadable from "@/components/Loadable";
import MinimalLayout from "@/layout/MinimalLayout";

// render - login
const PublicErrorPage = Loadable(lazy(() => import("@/pages/extra-pages/PublicErrorPage")));
// ==============================|| AUTH ROUTING ||============================== //

const UtilRoutes = {
  path: "/",
  element: <MinimalLayout />,
  children: [
    {
      path: "public-error-page",
      element: <PublicErrorPage />
    }
  ]
};

export default UtilRoutes;
