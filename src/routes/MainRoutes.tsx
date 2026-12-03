// project import
import Loadable from "@/components/Loadable";
import MainLayout from "@/layout/MainLayout";
import CallHistory from "@/pages/call-history";
import DashboardDefault from "@/pages/dashboard";
import MyInvitation from "@/pages/my-invitation";
import MyOrganizations from "@/pages/my-orgs";
import Phonebook from "@/pages/phonebook";
import ZCC from "@/pages/zns";
// import MyOrganizations from "@/pages/my-invites/my-invites";
import Settings from "@/pages/settings";
import { lazy } from "react";
import ZNCDashboard from "@/pages/dashboard/oa-dashboard";
import UserDashboard from "@/pages/dashboard/zns-dashboard";

const UserTabs = Loadable(lazy(() => import("@/pages/user/UserTabs")));

const MainRoutes = {
  path: "/",
  element: <MainLayout view="default" />,
  children: [
    {
      path: "user",
      children: [
        {
          path: "profile",
          element: <UserTabs defaultTab={0} />
        },
        {
          path: "security",
          element: <UserTabs defaultTab={1} />
        }
      ]
    },
    {
      path: "user-dashboard",
      element: <UserDashboard />
    },
    {
      path: "/dashboard",
      element: <ZNCDashboard />
    },
    {
      path: "/orgs",
      element: <MyOrganizations />
    },
    {
      path: "/call_history",
      element: <CallHistory />
    },
    {
      path: "/zcc",
      element: <ZCC />
    },
    {
      path: "/invitation",
      element: <MyInvitation />
    }
  ]
};

export default MainRoutes;
