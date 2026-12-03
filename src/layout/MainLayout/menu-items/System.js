// assets
import DomainVerificationIcon from "@mui/icons-material/DomainVerification";
import ChecklistIcon from "@mui/icons-material/Checklist";
// icons
const icons = {
  DomainVerificationIcon
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const systemManagement = {
  id: "system",
  title: "System management",
  type: "system",
  children: [
    {
      id: "wedding-templates",
      title: "Wedding templates",
      type: "item",
      url: "/system/templates",
      icon: ChecklistIcon,
      breadcrumbs: false
    },
    {
      id: "wedding-pages",
      title: "All wedding pages",
      type: "item",
      url: "/system/all-pages",
      icon: ChecklistIcon,
      breadcrumbs: false
    },
    // {
    // 	id: 'subscriptions',
    // 	title: 'System subscriptions',
    // 	type: 'item',
    // 	url: '/system/subscriptions',
    // 	icon: ChecklistIcon,
    // 	breadcrumbs: false
    // },
    // {
    // 	id: 'guest registration',
    // 	title: 'Guest registration',
    // 	type: 'item',
    // 	url: '/system/guest-registration',
    // 	icon: ChecklistIcon,
    // 	breadcrumbs: false
    // },
    {
      id: "customer support",
      title: "Customer Support",
      type: "item",
      url: "/system/customer-support",
      icon: ChecklistIcon,
      breadcrumbs: false
    },
    {
      id: "vendors",
      title: "System vendors",
      type: "item",
      url: "/system/vendors",
      icon: ChecklistIcon,
      breadcrumbs: false
    },
    {
      id: "Landing-page",
      title: "Landing page",
      type: "item",
      url: "/system/page-data",
      icon: ChecklistIcon,
      breadcrumbs: false
    },
    {
      id: "ai-tools",
      title: "AI Tools",
      type: "item",
      url: "/system/ai-tools",
      icon: ChecklistIcon,
      breadcrumbs: false
    },
    {
      id: "designer-tools",
      title: "Designer Tools",
      type: "item",
      url: "/system/designer-tools/designer-registration",
      icon: ChecklistIcon,
      breadcrumbs: false
    },
    {
      id: "planner-tools",
      title: "Planner Tools",
      type: "item",
      url: "/system/planner-tools/planner-registration",
      icon: ChecklistIcon,
      breadcrumbs: false
    }
  ]
};

export default systemManagement;
