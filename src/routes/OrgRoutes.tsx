// project import
import Loadable from "@/components/Loadable";
import OrgLayout from "@/layout/OrgLayout";
import Customer from "@/pages/customer/customer";
import UserDashboard from "@/pages/dashboard/zns-dashboard";
import Member from "@/pages/member/member";
import ZNCCampaign from "@/pages/zns/campaign";
import ZNCTemplate from "@/pages/zns/template";
import TemplateId from "@/pages/zns/templateid";
import { lazy } from "react";
import OADashboard from "@/pages/dashboard/oa-dashboard";
import OA from "@/pages/oa";
import ZnsDashboard from "@/pages/dashboard/zns-dashboard";
import CustomerOA from "@/pages/customer/customer-oa";
import Chat from "@/pages/chat";
import SaleDashboard from "@/pages/dashboard/sale-dashboard";
import Sales from "@/pages/sales";

const SettingTabs = Loadable(lazy(() => import("@/pages/settings/index")));

const OrgRoutes = {
  path: "/orgs/:orgId",
  element: <OrgLayout view="default" />,
  children: [
    {
      path: "",
      element: <></>
    },
    {
      path: "user",
      element: <SettingTabs></SettingTabs>
    },
    {
      path: "setting",
      children: [
        {
          path: "organization",
          element: <SettingTabs defaultTab={0} />
        },
        {
          path: "oa",
          element: <SettingTabs defaultTab={1} />
        }
      ]
    },
    {
      path: "dashboard-oa",
      element: <OADashboard />
    },
    {
      path: "dashboard-zns",
      element: <ZnsDashboard />
    },
    {
      path: "dashboard-sale",
      element: <SaleDashboard />
    },
    {
      path: "user",
      element: <UserDashboard />
    },
    {
      path: "member",
      element: <Member />
    },
    {
      path: "customer-oa",
      element: <CustomerOA />
    },
    {
      path: "customers",
      element: <Customer />
    },
    {
      path: "sales",
      element: <Sales />
    },
    {
      path: "oa",
      element: <OA />
    },
    {
      path: "zns/template",
      element: <ZNCTemplate />
    },
    {
      path: "zns/template/:templateId",
      element: <TemplateId />
    },
    {
      path: "zns/campaign",
      element: <ZNCCampaign />
    },
    {
      path: "chat",
      element: <Chat />
    }
  ]
};

export default OrgRoutes;
