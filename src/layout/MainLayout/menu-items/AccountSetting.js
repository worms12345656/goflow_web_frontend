// assets
import { LockOutlined, SettingOutlined, UserAddOutlined, ShoppingCartOutlined } from "@ant-design/icons";

// icons
const icons = {
  UserAddOutlined,
  SettingOutlined,
  LockOutlined,
  ShoppingCartOutlined
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const accountSetting = {
  id: "group-account-setting",
  title: "Account Setting",
  type: "group",
  children: [
    {
      id: "user-profile",
      title: "Personal Profile",
      type: "item",
      url: "/user/profile",
      icon: icons.UserAddOutlined
    },
    {
      id: "security-setting",
      title: "Security Setting",
      type: "item",
      url: "/user/security",
      icon: icons.LockOutlined
    }
  ]
};

export default accountSetting;
