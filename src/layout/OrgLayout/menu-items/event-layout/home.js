// assets
import HomeIcon from "@mui/icons-material/Home";
// icons
const icons = {
  HomeIcon
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const home = (eventId) => {
  return {
    id: "event-back-to-home",
    // title: 'Event overview',
    type: "group",
    children: [
      {
        id: "event-back-to-home",
        title: "Home",
        type: "item",
        url: `/events/my-events`,
        icon: icons.HomeIcon
      }
    ]
  };
};

export default home;
