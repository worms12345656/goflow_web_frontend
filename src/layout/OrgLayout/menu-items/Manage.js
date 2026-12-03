// assets
import { DashboardOutlined, UserAddOutlined} from "@ant-design/icons";
import { Monitor } from "@mui/icons-material";
import BusinessIcon from '@mui/icons-material/Business';
import Groups2Icon from '@mui/icons-material/Groups2';

// icons
const icons = {
  Groups2Icon,
  DashboardOutlined,
  UserAddOutlined,
  BusinessIcon
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const manageItems = (orgId) => ({
  id: "manage",
  title: "Overall Management",
  type: "group",
  children: [
    {
      id: "setting-org",
      title: "Organization Information",
      type: "item",
      url: `/orgs/${orgId}/setting/organization`,
      icon: BusinessIcon,
      breadcrumbs: false
    },
    {
      id: "setting-oa",
      title: "OA Information",
      type: "item",
      url: `/orgs/${orgId}/setting/oa`,
      icon: Monitor,
      breadcrumbs: false
    },
    {
        id: "member",
        title: "Member",
        type: "item",
        url: `/orgs/${orgId}/member`,
        icon: icons.Groups2Icon
    },
  ]
});

export default manageItems;
