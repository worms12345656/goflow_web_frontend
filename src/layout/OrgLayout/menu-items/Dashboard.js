// assets
import { DashboardOutlined, UserOutlined } from "@ant-design/icons";
import { Apartment, Call } from "@mui/icons-material";
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
// icons
const icons = {
  DashboardOutlined,
  AutoGraphIcon,
  QueryStatsIcon
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const dashboardItems = (orgId) => ({
  id: "group-dashboard",
  title: "Dashboard",
  type: "group",
  children: [
    {
      id: "oa-dashboard",
      title: "OA Dashboard",
      type: "item",
      url: `/orgs/${orgId}/dashboard-oa`,
      icon: icons.AutoGraphIcon,
      breadcrumbs: false
    },
    {
      id: "zns-dashboard",
      title: "ZNS Dashboard",
      type: "item",
      url: `/orgs/${orgId}/dashboard-zns`,
      icon: icons.DashboardOutlined,
      breadcrumbs: false
    },
    {
      id: "sale-dashboard",
      title: "Sale Dashboard",
      type: "item",
      url: `/orgs/${orgId}/dashboard-sale`,
      icon: icons.QueryStatsIcon,
      breadcrumbs: false
    }
  ]
});

export default dashboardItems;
