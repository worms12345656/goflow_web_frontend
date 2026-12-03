// project import
import information from "./information";
import weddingPlanning from "./weddingPlanning";
import home from "./home";
import vendor from "./vendor";
import ai from "./ai";
// ==============================|| MENU ITEMS ||============================== //

const eventLayoutItems = (eventId) => {
  // , ai(eventId)
  return {
    items: [home(eventId), information(eventId), weddingPlanning(eventId), vendor(eventId)]
  };
};

export default eventLayoutItems;
