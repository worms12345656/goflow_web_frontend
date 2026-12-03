// assets
import DateRangeIcon from "@mui/icons-material/DateRange";
import DomainVerificationIcon from "@mui/icons-material/DomainVerification";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import BusinessIcon from '@mui/icons-material/Business';
import ForwardToInboxIcon from '@mui/icons-material/ForwardToInbox';

// icons
const icons = {
  BusinessIcon,
  ForwardToInboxIcon,
  DomainVerificationIcon,
  ShoppingCartCheckoutIcon,
  DateRangeIcon
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const orgItems = {
  id: "org-module",
  title: "Manage Organization",
  type: "group",
  children: [
    {
      id: "my-organization",
      title: "My Organizations",
      type: "item",
      url: "/orgs",
      icon: icons.BusinessIcon,
      breadcrumbs: true
    },
    {
      id: "my-invitation",
      title: "My Invitations",
      type: "item",
      url: "/invitation",
      icon: icons.ForwardToInboxIcon,
      breadcrumbs: false
    }
  ]
};

export default orgItems;
