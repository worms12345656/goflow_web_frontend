// assets
import { DashboardOutlined } from "@ant-design/icons";
import { Monitor } from "@mui/icons-material";

// icons
const icons = {
  DashboardOutlined
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const zaloItems = {
  id: "group-zalo",
  title: "Zalo Cloud",
  type: "group",
  children: [
    {
      id: "ZCC",
      title: "ZCC",
      type: "item",
      url: "/zcc",
      icon: Monitor,
      breadcrumbs: false
    },
    {
      id: "ZNC",
      title: "ZNC",
      type: "item",
      url: "/zncdd",
      icon: Monitor,
      breadcrumbs: false
    },
    {
      id: "user-list",
      title: "User List",
      type: "item",
      url: "/usserkkk",
      icon: Monitor,
      breadcrumbs: false
    }
  ]
};

export default zaloItems;
