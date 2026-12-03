// assets
import { LockOutlined, SettingOutlined, ShoppingCartOutlined, UserAddOutlined } from "@ant-design/icons";
import PeopleIcon from "@mui/icons-material/People";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ChecklistIcon from "@mui/icons-material/Checklist";
import TimelineIcon from "@mui/icons-material/Timeline";
import AlignHorizontalLeftRoundedIcon from "@mui/icons-material/AlignHorizontalLeftRounded";
import DomainVerificationIcon from "@mui/icons-material/DomainVerification";
import MonitorIcon from "@mui/icons-material/Monitor";
import RsvpIcon from "@mui/icons-material/Rsvp";
import StoreIcon from "@mui/icons-material/Store";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";

const icons = {
  AlignHorizontalLeftRoundedIcon,
  StoreIcon,
  MonitorIcon,
  UserAddOutlined,
  SettingOutlined,
  LockOutlined,
  ShoppingCartOutlined,
  PeopleIcon,
  AttachMoneyIcon,
  ChecklistIcon,
  TimelineIcon,
  DomainVerificationIcon,
  RsvpIcon,
  ChatOutlinedIcon
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const weddingPlanning = (eventId) => {
  return {
    id: "wedding-planning-group",
    title: "Planning event",
    type: "group",
    children: [
      {
        id: "event-manage-pages",
        title: "Invitation page",
        type: "item",
        url: `/event/${eventId}/manage-pages`,
        icon: icons.MonitorIcon
      },
      {
        id: "event-manage-tasks",
        title: "Tasklist",
        type: "item",
        url: `/event/${eventId}/manage-tasks`,
        icon: icons.ChecklistIcon
      },
      {
        id: "event-manage-budgets",
        title: "Budget",
        type: "item",
        url: `/event/${eventId}/manage-budgets`,
        icon: icons.AttachMoneyIcon
      },
      {
        id: "event-manage-timelines",
        title: "Timeline",
        type: "item",
        url: `/event/${eventId}/manage-timelines`,
        icon: icons.AlignHorizontalLeftRoundedIcon
      },
      {
        id: "event-manage-guests",
        title: "Guest",
        type: "item",
        url: `/event/${eventId}/manage-guests`,
        icon: icons.RsvpIcon
      },
      {
        id: "event-chat",
        title: "Chat",
        type: "item",
        url: `/event/${eventId}/chat`,
        icon: icons.ChatOutlinedIcon
      }
    ]
  };
};

export default weddingPlanning;
