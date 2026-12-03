// assets
import { LockOutlined, SettingOutlined, ShoppingCartOutlined, UserAddOutlined } from "@ant-design/icons";
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';

// icons
const icons = {
  UserAddOutlined,
  SettingOutlined,
  LockOutlined,
  ShoppingCartOutlined,
  EmojiPeopleIcon,
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const customerItems = (orgId) => ({
  id: "group-account-setting",
  title: "Customer Management",
  type: "group",
  children: [
    {
      id: "oa-customer",
      title: "OA Customer List",
      type: "item",
      url: `/orgs/${orgId}/customer-oa`,
      icon: icons.EmojiPeopleIcon
    },
    {
      id: "customer",
      title: "Customer List",
      type: "item",
      url: `/orgs/${orgId}/customers`,
      icon: icons.UserAddOutlined
    }
    // {
    //   id: "customer-behavior",
    //   title: "Behavior",
    //   type: "item",
    //   url: "/",
    //   icon: icons.LockOutlined
    // }
  ]
});

export default customerItems;
