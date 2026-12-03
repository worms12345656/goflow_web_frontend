import StoreIcon from "@mui/icons-material/Store";

// icons
const icons = {
  StoreIcon
};

const vendor = (eventId) => {
  return {
    id: "event-vendor",
    title: "Connecting vendors",
    type: "group",
    children: [
      {
        id: "event-manage-vendors",
        title: "Vendor",
        type: "item",
        url: `/event/${eventId}/manage-vendors`,
        icon: icons.StoreIcon
      }
    ]
  };
};

export default vendor;
