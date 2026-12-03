// assets
import DateRangeIcon from "@mui/icons-material/DateRange";
import DomainVerificationIcon from "@mui/icons-material/DomainVerification";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import CampaignIcon from '@mui/icons-material/Campaign';
import AutoAwesomeMotionIcon from '@mui/icons-material/AutoAwesomeMotion';

// icons
const icons = {
  DomainVerificationIcon,
  ShoppingCartCheckoutIcon,
  DateRangeIcon,
  CampaignIcon,
  AutoAwesomeMotionIcon
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const znsItems = (orgId) => ({
  id: "zns",
  title: "ZNS Management",
  type: "group",
  children: [
    {
      id: "zns-template",
      title: "ZNS Template",
      type: "item",
      url: `/orgs/${orgId}/zns/template`,
      icon: icons.AutoAwesomeMotionIcon,
      breadcrumbs: false
    },
    {
      id: "zns-campaign",
      title: "ZNS Campaign",
      type: "item",
      url: `/orgs/${orgId}/zns/campaign`,
      icon: icons.CampaignIcon
    }
  ]
});

export default znsItems;
