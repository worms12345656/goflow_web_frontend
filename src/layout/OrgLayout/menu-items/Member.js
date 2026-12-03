// assets
import { LockOutlined, SettingOutlined, ShoppingCartOutlined, UserAddOutlined } from "@ant-design/icons";

// icons
const icons = {
  UserAddOutlined,
  SettingOutlined,
  LockOutlined,
  ShoppingCartOutlined
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const memberItems = (orgId) => ({
  id: "group-member-setting",
  title: "Organizations",
  type: "group",
  children: [
    {
      id: "memberOA",
      title: "OA",
      type: "item",
      url: `/orgs/${orgId}/oa`,
      icon: icons.UserAddOutlined
    },
    {
      id: "Member",
      title: "Member",
      type: "item",
      url: `/orgs/${orgId}/member`,
      icon: icons.UserAddOutlined
    }
  ]
});

export default memberItems;
