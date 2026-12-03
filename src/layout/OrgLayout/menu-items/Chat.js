// assets
import { WechatOutlined } from "@ant-design/icons";

// icons
const icons = {
  WechatOutlined,
};

// ==============================|| MENU ITEMS - CHAT ||============================== //

const chatItems = (orgId) => ({
  id: "group-chat",
  title: "Chat",
  type: "group",
  children: [
    {
      id: "chat",
      title: "Chat",
      type: "item",
      url: `/orgs/${orgId}/chat`,
      icon: icons.WechatOutlined,
    }
  ],
});

export default chatItems;