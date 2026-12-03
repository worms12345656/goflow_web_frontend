// assets
import SummarizeIcon from "@mui/icons-material/Summarize";
import PeopleIcon from "@mui/icons-material/People";
import QueryStatsSharpIcon from "@mui/icons-material/QueryStatsSharp";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
// icons
const icons = {
  QueryStatsSharpIcon,
  PeopleIcon,
  SummarizeIcon,
  ChatOutlinedIcon
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const information = (eventId) => {
  return {
    id: "event-information",
    title: "Event information",
    type: "group",
    children: [
      {
        id: "event-overview",
        title: "Overview",
        type: "item",
        url: `/event/${eventId}/overview`,
        icon: icons.SummarizeIcon
      },
      {
        id: "event-dashboard",
        title: "Dashboard",
        type: "item",
        url: `/event/${eventId}/dashboard`,
        icon: icons.QueryStatsSharpIcon
      },
      {
        id: "event-members",
        title: "Member",
        type: "item",
        url: `/event/${eventId}/members`,
        icon: icons.PeopleIcon
      }
    ]
  };
};

export default information;
