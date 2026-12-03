// assets
import { DashboardOutlined, UserOutlined } from "@ant-design/icons";
import { Apartment, Call } from "@mui/icons-material";

// icons
const icons = {
  DashboardOutlined
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const dashboardItems = {
  id: "group-dashboard",
  title: "Dashboard",
  type: "group",
  children: [
    {
      id: "zncDashboard",
      title: "ZNC",
      type: "item",
      url: "/dashboard",
      icon: Apartment,
      breadcrumbs: false
    },
    {
      id: "userDashboard",
      title: "User Dashboard",
      type: "item",
      url: "/user-dashboard",
      icon: UserOutlined,
      breadcrumbs: false
    }
  ]
};

export default dashboardItems;
