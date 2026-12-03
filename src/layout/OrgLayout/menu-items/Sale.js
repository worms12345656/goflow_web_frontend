// assets
import { LockOutlined, SettingOutlined, ShoppingCartOutlined, UserAddOutlined } from "@ant-design/icons";
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';
import StoreIcon from '@mui/icons-material/Store';
// icons
const icons = {
  UserAddOutlined,
  SettingOutlined,
  LockOutlined,
  ShoppingCartOutlined,
  EmojiPeopleIcon,
  StoreIcon,
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const saleItems = (orgId) => ({
  id: "group-sale",
  title: "Sale Management",
  type: "group",
  children: [
    {
      id: "sale",
      title: "Sale Management",
      type: "item",
      url: `/orgs/${orgId}/sales`,
      icon: icons.StoreIcon
    },
  ]
});

export default saleItems;
