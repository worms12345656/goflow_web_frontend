// assets
import DomainVerificationIcon from "@mui/icons-material/DomainVerification";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import DateRangeIcon from "@mui/icons-material/DateRange";
// icons
const icons = {
  DomainVerificationIcon,
  ShoppingCartCheckoutIcon,
  DateRangeIcon
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const weddingInvitation = {
  id: "group-invitation-module",
  title: "Manage projects",
  type: "group",
  children: [
    {
      id: "manage-events",
      title: "Manage events",
      type: "item",
      url: "/events/my-events",
      icon: icons.DateRangeIcon,
      breadcrumbs: false
    }
    // {
    // 	id: 'manage-pages',
    // 	title: 'Manage pages',
    // 	type: 'item',
    // 	url: '/pages/my-pages',
    // 	icon: icons.DomainVerificationIcon,
    // 	breadcrumbs: false
    // }
  ]
};

export default weddingInvitation;
